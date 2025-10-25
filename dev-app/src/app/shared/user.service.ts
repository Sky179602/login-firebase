import { Injectable } from '@angular/core';
import { User } from './Interface/user';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private emailKey = 'userEmail';
  private roleKey = 'userRole';
  user: User = {
    emailId: undefined,
  };
  setRole(email: any) {
    if (email == 'admin@gmail.com') {
      this.user.role = 'admin';
      localStorage.setItem(this.emailKey, email);
      localStorage.setItem(this.roleKey, this.user.role);
    } else if (email == 'analyst@gmail.com') {
      this.user.role = 'analyst';
      localStorage.setItem(this.emailKey, email);
      localStorage.setItem(this.roleKey, this.user.role);
    } else {
      this.user.role = 'Normal';
      localStorage.setItem(this.emailKey, email);
      localStorage.setItem(this.roleKey, this.user.role);
    }
  }
}
