import { FallbackComponent } from '@/shared/components/fallback/fallback.component';
import { loadRemoteModule } from '@angular-architects/native-federation';
import { AfterViewInit, Component, ElementRef, ViewChild, ViewContainerRef } from '@angular/core';

@Component({
  selector: 'bfes-react-components',
  standalone: true,
  template: `<div #reactContainer></div>`,
})
export class ReactComponentsComponent implements AfterViewInit {
  @ViewChild('reactContainer', { static: true }) reactContainer!: ElementRef<HTMLDivElement>;

  async ngAfterViewInit() {
    try {
      const m = await loadRemoteModule({
        remoteName: 'mfe1',
        exposedModule: './component',
      });

      if (m && typeof m.mount === 'function') {
        m.mount(this.reactContainer.nativeElement);
      }
    } catch (err) {
      console.error('❌ Remote component load failed:', err);
    }
  }
}
