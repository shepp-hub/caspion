import electronUpdater from 'electron-updater';
import logger from '../logging/logger';
import { isLinuxArm64 } from '../platform';

const { autoUpdater } = electronUpdater;

export interface UpdateInfo {
  version: string;
}

autoUpdater.logger = logger;
autoUpdater.autoDownload = false;

export const checkForUpdate = async () =>
  new Promise<UpdateInfo | false>((resolve, reject) => {
    if (isLinuxArm64) {
      reject(new Error('Automatic updates are not available for linux-arm64 builds; rebuild from source to update.'));
      return;
    }
    autoUpdater.once('error', reject);
    autoUpdater.once('update-available', (info: UpdateInfo) => resolve(info));
    autoUpdater.once('update-not-available', () => resolve(false));
    autoUpdater.checkForUpdates();
  });

export const downloadUpdate = async () =>
  new Promise<electronUpdater.UpdateDownloadedEvent>((resolve, reject) => {
    autoUpdater.once('error', reject);
    autoUpdater.once('update-downloaded', resolve);
    autoUpdater.downloadUpdate();
  });

export const quitAndInstall = () => {
  logger.info('Quitting and installing update');
  setImmediate(() => autoUpdater.quitAndInstall());
};
