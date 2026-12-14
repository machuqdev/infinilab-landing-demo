/**
 * Notice & Notification Dispatcher for Infinilab Web Application
 */

export interface NoticeOptions {
  msg: string;
  isSuccess?: boolean;
  type?: 'success' | 'error' | 'warning' | 'info';
  duration?: number;
}

export function notice(options: NoticeOptions | string) {
  if (typeof window === 'undefined') return;

  const payload: NoticeOptions =
    typeof options === 'string'
      ? { msg: options, isSuccess: true, type: 'info', duration: 4000 }
      : {
          msg: options.msg,
          isSuccess: options.isSuccess ?? (options.type !== 'error'),
          type:
            options.type ||
            (options.isSuccess === false ? 'error' : 'success'),
          duration: options.duration || 4000,
        };

  window.dispatchEvent(
    new CustomEvent('infinilab_notice', { detail: payload })
  );
}

export default notice;
