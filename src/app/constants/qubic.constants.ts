/**
 * Qubic Application Constants
 *
 * This file contains constant values used throughout the Qubic Wallet application.
 */

import { QubicDefinitions } from '@qubic-lib/qubic-ts-library/dist/QubicDefinitions';

/**
 * Standard length of a Qubic public address
 */
export const QUBIC_ADDRESS_LENGTH = 60;

/**
 * Maximum number of accounts that can be added to the wallet
 * This limit is enforced for performance optimization reasons
 */
export const MAX_WALLET_ACCOUNTS = 15;

/**
 * Fee required for transferring assets (managed by QX)
 * Sourced from QubicDefinitions.QX_TRANSFER_ASSET_FEE
 */
export const ASSET_TRANSFER_FEE = QubicDefinitions.QX_TRANSFER_ASSET_FEE;

/**
 * Source identifiers for Transfer Share Management Rights procedure.
 * Both singular ('TransferShareManagementRights') and plural ('TransferSharesManagementRights')
 * forms exist across different contract versions. Matched case-insensitively.
 */
export const TRANSFER_RIGHTS_IDENTIFIERS = [
  'TransferShareManagementRights',
  'TransferSharesManagementRights',
] as const;

/**
 * Source identifiers for Revoke Asset Management Rights procedure.
 * Matched case-insensitively.
 */
export const REVOKE_RIGHTS_IDENTIFIERS = [
  'RevokeAssetManagementRights',
] as const;

/**
 * Web wallet deprecation: the date the web wallet stops being available,
 * and the wallets users are pointed to in the deprecation banner.
 */
export const WEB_WALLET_END_DATE = new Date(2026, 11, 31);
export const WALLET_DESKTOP_URL = 'https://github.com/qubic/Qubic.NET.Wallet';
export const WALLET_APP_IOS_URL = 'https://apps.apple.com/us/app/qubic-wallet/id6502265811';
export const WALLET_APP_ANDROID_URL = 'https://play.google.com/store/apps/details?id=org.qubic.wallet';
export const WALLET_EXTENSION_URL = 'https://chromewebstore.google.com/detail/qubic-wallet/faikgnccfganegkhioimnccfjikbeldn';
