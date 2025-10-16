import { Alert } from 'react-native';
import { strings } from '../helper/strings';

export const showDeleteConfirmation = (
  title: string,
  onConfirm: () => void,
  onCancel?: () => void
): void => {
  Alert.alert(
    strings.delete_chat_title,
    strings.delete_chat_message.replace('{title}', title),
    [
      {
        text: strings.cancel,
        style: 'cancel',
        onPress: onCancel,
      },
      {
        text: strings.delete,
        style: 'destructive',
        onPress: onConfirm,
      },
    ],
    { cancelable: true }
  );
};

export const showSuccessAlert = (message: string): void => {
  Alert.alert(`✅ ${strings.success}`, message);
};

export const showErrorAlert = (message: string): void => {
  Alert.alert(`❌ ${strings.error}`, message);
};

export const showConfirmationAlert = (
  title: string,
  message: string,
  onConfirm: () => void,
  onCancel?: () => void
): void => {
  Alert.alert(
    title,
    message,
    [
      {
        text: strings.cancel,
        style: 'cancel',
        onPress: onCancel,
      },
      {
        text: strings.confirm,
        onPress: onConfirm,
      },
    ],
    { cancelable: true }
  );
};
