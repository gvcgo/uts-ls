import ItemClickListener from './ItemClickListener';
export { ItemClickListener };
import ShowLoadingSuccess from './ShowLoadingSuccess';
export { ShowLoadingSuccess };
import UTSDialog from './UTSDialog';
export { UTSDialog };
import ShowToastSuccess from './ShowToastSuccess';
export { ShowToastSuccess };
import ShowLoadingOptions from './ShowLoadingOptions';
export { ShowLoadingOptions };
import ShowActionSheetFail from './ShowActionSheetFail';
export { ShowActionSheetFail };
import CancelClickListener from './CancelClickListener';
export { CancelClickListener };
import MainThreadRunnable from './MainThreadRunnable';
export { MainThreadRunnable };
import ShowLoadingFail from './ShowLoadingFail';
export { ShowLoadingFail };
import ShowActionSheetSuccess from './ShowActionSheetSuccess';
export { ShowActionSheetSuccess };
import WaitingDismissListener from './WaitingDismissListener';
export { WaitingDismissListener };
import ShowToastFail from './ShowToastFail';
export { ShowToastFail };
import WaitingView from './WaitingView';
export { WaitingView };
import ShowModalSuccess from './ShowModalSuccess';
export { ShowModalSuccess };
export var showModal: kotlin.jvm.functions.Function1
export var showToast: kotlin.jvm.functions.Function1
export var utsDialog: uts.sdk.modules.DCloudUniPrompt.UTSDialog
export var hideToast: kotlin.jvm.functions.Function0
export var androidToast: android.widget.Toast
export var uniActionSheet: uts.sdk.modules.DCloudUniPrompt.UniActionSheet
export var showActionSheet: kotlin.jvm.functions.Function1
export var showLoading: kotlin.jvm.functions.Function1
export var toast: uts.sdk.modules.DCloudUniPrompt.WaitingView
export var toastType: java.lang.String
export var timeout: java.lang.Number
export var hideLoading: kotlin.jvm.functions.Function0
export function getTimeout(): Number;
export function getHideLoading(): Function0<any>;
export function setUniActionSheet(param0: UniActionSheet): void;
export function setUtsDialog(param0: UTSDialog): void;
export function getShowActionSheet(): Function1<any>;
export function getHideToast(): Function0<any>;
export function setTimeout(param0: Number): void;
export function hideLoadingImpl(): void;
export function getUniActionSheet(): UniActionSheet;
export function getShowModal(): Function1<any>;
export function showLoadingImpl(param0: ShowLoadingOptions): void;
export function setAndroidToast(param0: Toast): void;
export function makeToast(param0: ShowToastOptions, param1: string, param2: string): void;
export function showToastImpl(param0: ShowToastOptions): void;
export function getShowToast(): Function1<any>;
export function getShowLoading(): Function1<any>;
export function isValidColor(param0: string): boolean;
export function getUtsDialog(): UTSDialog;
export function showModalImpl(param0: ShowModalOptions): void;
export function setToast(param0: WaitingView): void;
export function setToastType(param0: string): void;
export function getAndroidToast(): Toast;
export function actionSheetImpl(param0: ShowActionSheetOptions): void;
export function getToast(): WaitingView;
export function hideToastImpl(): void;
export function closeToast(param0: string): void;
export function makeLoading(param0: ShowLoadingOptions, param1: string, param2: string): void;
export function getToastType(): string;
import UniActionSheet from './UniActionSheet';
export { UniActionSheet };
import ShowActionSheetOptions from './ShowActionSheetOptions';
export { ShowActionSheetOptions };
import ShowToastOptions from './ShowToastOptions';
export { ShowToastOptions };
import TouchInterceptorListener from './TouchInterceptorListener';
export { TouchInterceptorListener };
import ShowModalOptions from './ShowModalOptions';
export { ShowModalOptions };
import ShowModalFail from './ShowModalFail';
export { ShowModalFail };
import ItemAdapter from './ItemAdapter';
export { ItemAdapter };
import Popover from './Popover';
export { Popover };
