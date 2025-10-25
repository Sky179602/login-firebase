import { inject, Injectable } from '@angular/core';
import {
  Auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from '@angular/fire/auth';
import {
  collection,
  collectionData,
  doc,
  DocumentReference,
  Firestore,
  getDoc,
  setDoc,
} from '@angular/fire/firestore';
import { firestore } from '../../environment/environment';
import { Observable } from 'rxjs';

interface UserType {
  uid: string;
  email: string | null;
  createdAt: Date;
  lastLogin: Date;
}
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private auth: Auth = inject(Auth);
  private firestore = inject(Firestore);

  login(email: string, password: string): Promise<any> {
    return signInWithEmailAndPassword(this.auth, email, password);
    this.saveUserToFirestore(this.auth, this.firestore);
  }

  register(email: string, password: string): Promise<any> {
    return createUserWithEmailAndPassword(this.auth, email, password);
  }

  async saveUserToFirestore(auth: Auth, firestore: Firestore) {
    const user = auth.currentUser;
    if (!user) return;

    const userRef: DocumentReference<UserType> = doc(
      firestore,
      'users',
      user.uid
    ) as DocumentReference<UserType>;
    const existing = await getDoc(userRef);

    if (!existing.exists()) {
      const newUser: UserType = {
        uid: user.uid,
        email: user.email,
        createdAt: new Date(),
        lastLogin: new Date(),
      };
      await setDoc(userRef, newUser);
    } else {
      await setDoc(userRef, { lastLogin: new Date() }, { merge: true });
    }
  }

  getAllUsers(): Observable<any[]> {
    const usersRef = collection(this.firestore, 'users');
    return collectionData(usersRef, { idField: 'id' });
  }
}
