import { environment } from '../../../../environments/environments';
import { Injectable } from '@angular/core';
import * as CryptoJS from 'crypto-js';

@Injectable({
  providedIn: 'root',
})
export class EncryptDecryptService {
  encrypt(data: any): string {
    const value = typeof data === 'string' ? data : JSON.stringify(data);
    return CryptoJS.AES.encrypt(value, environment.encryptCode).toString();
  }

  decrypt<T = any>(encryptedData: string): T | string | null {
    try {
      const bytes = CryptoJS.AES.decrypt(encryptedData, environment.encryptCode);
      const decrypted = bytes.toString(CryptoJS.enc.Utf8);
      try {
        return JSON.parse(decrypted) as T;
      } catch {
        return decrypted;
      }
    } catch (error) {
      console.error('Decrypt Error:', error);
      return null;
    }
  }
}
