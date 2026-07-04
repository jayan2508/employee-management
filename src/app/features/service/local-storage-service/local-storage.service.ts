import { Injectable } from '@angular/core';
import { EncryptDecryptService } from '../encrypt-decrypt-service/encrypt-decrypt.service';

@Injectable({
  providedIn: 'root',
})
export class LocalStorageService {
  constructor(private encryptDecryptService: EncryptDecryptService) {}

  setItem(key: string, value: any): void {
    const encrypted = this.encryptDecryptService.encrypt(value);
    localStorage.setItem(key, encrypted);
  }

  /**
   * Get decrypted data
   */
  getItem<T>(key: string): string | T | null {
    const value = localStorage.getItem(key);

    if (!value) {
      return null;
    }

    return this.encryptDecryptService.decrypt<T>(value);
  }
}
