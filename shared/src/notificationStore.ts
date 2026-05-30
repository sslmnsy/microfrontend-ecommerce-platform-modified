import { Subject } from 'rxjs';

export interface Notification {
  message: string;
  type: 'success' | 'error' | 'info';
  id: number;
}

export const notification$ = new Subject<Notification>();

export const showNotification = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
  notification$.next({ message, type, id: Date.now() });
};