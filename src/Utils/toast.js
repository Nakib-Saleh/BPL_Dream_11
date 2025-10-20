import { ToastContainer, toast } from 'react-toastify';

export const topCenterSuccess = (msg) => {
    toast.success(msg, {
      position: 'top-center',
    });
};

export const topCenterError = (msg) => {
    toast.error(msg, {
      position: 'top-center',
    });
};
export const topRightWarning = (msg) => {
    toast.error(msg, {
      position: 'top-right',
    });
};



