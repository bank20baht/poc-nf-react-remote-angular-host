import { Component, NgZone, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'host-root',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('angular-host');

  fromReact = '';
  toReact = 'hello from Angular';

  private handleFromReact = (event: Event) => {
    // ใส่ใน Zone เพื่อให้ Angular detect change ได้ชัวร์
    this.zone.run(() => {
      const ce = event as CustomEvent<string>;
      console.log('[Angular] received REMOTE_DISPATCH_EVENT:', ce.detail);
      this.fromReact = ce.detail ?? '';
    });
  };

  constructor(private zone: NgZone) {}

  ngOnInit(): void {
    // 1) ฟัง event จาก React: REMOTE_DISPATCH_EVENT
    window.addEventListener('REMOTE_DISPATCH_EVENT', this.handleFromReact as EventListener);
  }

  ngOnDestroy(): void {
    window.removeEventListener('REMOTE_DISPATCH_EVENT', this.handleFromReact as EventListener);
  }

  // 2) ยิง event ไปให้ React ที่กำลัง listen ที่ REMOTE_LISTEN_EVENT
  dispatchToReact(): void {
    console.log('[Angular] dispatch REMOTE_LISTEN_EVENT with:', this.toReact);
    window.dispatchEvent(new CustomEvent<string>('REMOTE_LISTEN_EVENT', { detail: this.toReact }));
  }
}
