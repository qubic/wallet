import { Component } from '@angular/core';
import { TranslocoService } from '@ngneat/transloco';
import {
  WEB_WALLET_END_DATE,
  WALLET_DESKTOP_URL,
  WALLET_APP_IOS_URL,
  WALLET_APP_ANDROID_URL,
  WALLET_EXTENSION_URL,
} from '../../constants/qubic.constants';

@Component({
  selector: 'qli-deprecation-banner',
  templateUrl: './deprecation-banner.component.html',
  styleUrls: ['./deprecation-banner.component.scss'],
})
export class DeprecationBannerComponent {
  public readonly walletDesktopUrl = WALLET_DESKTOP_URL;
  public readonly walletAppIosUrl = WALLET_APP_IOS_URL;
  public readonly walletAppAndroidUrl = WALLET_APP_ANDROID_URL;
  public readonly walletExtensionUrl = WALLET_EXTENSION_URL;

  constructor(private transloco: TranslocoService) {}

  public get deprecationDate(): string {
    const lang = this.transloco.getActiveLang();
    const locale = lang === 'cn' ? 'zh' : lang === 'jp' ? 'ja' : lang;
    return WEB_WALLET_END_DATE.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
  }
}
