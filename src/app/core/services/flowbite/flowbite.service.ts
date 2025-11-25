// src/app/services/flowbite.service.ts
import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class FlowbiteService {
  // constructor(@Inject(PLATFORM_ID) private platformId: any) {}
  private readonly platformId = inject(PLATFORM_ID);
  loadFlowbite(callback: (flowbite: any) => void) {
    if (isPlatformBrowser(this.platformId)) {
      import('flowbite').then((flowbite) => {
        callback(flowbite);
      });
    }
  }
}
