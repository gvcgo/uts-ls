import ChooseVideoSuccessCallback from './ChooseVideoSuccessCallback';
export { ChooseVideoSuccessCallback };
import CompressImageOptions from './CompressImageOptions';
export { CompressImageOptions };
import LongPressActionsOptions from './LongPressActionsOptions';
export { LongPressActionsOptions };
import GetImageInfoOptions from './GetImageInfoOptions';
export { GetImageInfoOptions };
import LongPressActionsSuccessData from './LongPressActionsSuccessData';
export { LongPressActionsSuccessData };
import ChooseImageSuccessCallback from './ChooseImageSuccessCallback';
export { ChooseImageSuccessCallback };
import ChooseVideoOptions from './ChooseVideoOptions';
export { ChooseVideoOptions };
import ClosePreviewImageOptions from './ClosePreviewImageOptions';
export { ClosePreviewImageOptions };
import SaveVideoToPhotosAlbumOptions from './SaveVideoToPhotosAlbumOptions';
export { SaveVideoToPhotosAlbumOptions };
import GetImageInfoSuccessCallback from './GetImageInfoSuccessCallback';
export { GetImageInfoSuccessCallback };
import ClosePreviewImageSuccessCallback from './ClosePreviewImageSuccessCallback';
export { ClosePreviewImageSuccessCallback };
import MediaTranscoderListener from './MediaTranscoderListener';
export { MediaTranscoderListener };
import ChooseImageFailCallback from './ChooseImageFailCallback';
export { ChooseImageFailCallback };
import ClosePreviewImageFailCallback from './ClosePreviewImageFailCallback';
export { ClosePreviewImageFailCallback };
import MediaTranscoderListener1 from './MediaTranscoderListener1';
export { MediaTranscoderListener1 };
import PreviewImageFailCallback from './PreviewImageFailCallback';
export { PreviewImageFailCallback };
import ImageInfoTarget from './ImageInfoTarget';
export { ImageInfoTarget };
import PreviewImageOptions from './PreviewImageOptions';
export { PreviewImageOptions };
import SaveToAlbumTarget from './SaveToAlbumTarget';
export { SaveToAlbumTarget };
import GetVideoInfoOptions from './GetVideoInfoOptions';
export { GetVideoInfoOptions };
import SaveVideoToPhotosAlbumSuccessCallback from './SaveVideoToPhotosAlbumSuccessCallback';
export { SaveVideoToPhotosAlbumSuccessCallback };
import GetVideoInfoSuccessCallback from './GetVideoInfoSuccessCallback';
export { GetVideoInfoSuccessCallback };
import CompressOptions from './CompressOptions';
export { CompressOptions };
import CompressVideoSuccessCallback from './CompressVideoSuccessCallback';
export { CompressVideoSuccessCallback };
import GetImageInfoFailCallback from './GetImageInfoFailCallback';
export { GetImageInfoFailCallback };
import CompressImageSuccessCallback from './CompressImageSuccessCallback';
export { CompressImageSuccessCallback };
import PreviewImageSuccessCallback from './PreviewImageSuccessCallback';
export { PreviewImageSuccessCallback };
export var takeCameraFunction: kotlin.jvm.functions.Function3
export var getVideoInfo: kotlin.jvm.functions.Function1
export var albumFunction: kotlin.jvm.functions.Function3
export var cropFunction: kotlin.jvm.functions.Function3
export var compressVideo: kotlin.jvm.functions.Function1
export var CODE_CAMERA_ERROR: java.lang.Number
export var chooseImage: kotlin.jvm.functions.Function1
export var saveImageToPhotosAlbum: kotlin.jvm.functions.Function1
export var previewImage: kotlin.jvm.functions.Function1
export var openAlbumFunction: kotlin.jvm.functions.Function3
export var GALLERY_MEDIA_PICKER_RESULT: java.lang.Number
export var closePreviewImage: kotlin.jvm.functions.Function1
export var saveVideoToPhotosAlbum: kotlin.jvm.functions.Function1
export var takeVideoFunction: kotlin.jvm.functions.Function3
export var compressImage: kotlin.jvm.functions.Function1
export var chooseVideo: kotlin.jvm.functions.Function1
export var getImageInfo: kotlin.jvm.functions.Function1
export var DCIM_PATH: java.lang.String
export function chooseMediaImage(param0: ChooseImageOptions): void;
export function openGalleryActivity(param0: Number, param1: Number, param2: boolean, param3: io.dcloud.uts.UTSArray, param4: ChooseImageCropOptions): void;
export function getChooseImage(): Function1<any>;
export function saveExif(param0: string, param1: string): void;
export function getCompressImage(): Function1<any>;
export function getSaveImageToPhotosAlbum(): Function1<any>;
export function setAlbumFunction(param0: Function3<any>): void;
export function getCropFunction(): Function3<any>;
export function getTakeVideoFunction(): Function3<any>;
export function getTakeCameraFunction(): Function3<any>;
export function getDCIM_PATH(): string;
export function uniChooseVideo(param0: ChooseVideoOptions, param1: Function3<any>): void;
export function setOpenAlbumFunction(param0: Function3<any>): void;
export function getHeightAndWidth(param0: CompressOptions, param1: string, param2: string): void;
export function uniChooseImage(param0: ChooseImageOptions, param1: Function3<any>): void;
export function isNetPath(param0: string): boolean;
export function openCameraForVideo(param0: ChooseVideoOptions, param1: boolean): void;
export function copyFile(param0: string, param1: string): boolean;
export function loadFile(param0: SaveImageToPhotosAlbumOptions, param1: boolean): void;
export function str2Float(param0: string, param1: Number, param2: Number): Number;
export function getAlbumFunction(): Function3<any>;
export function openAlbumForImage(param0: ChooseImageOptions, param1: Number, param2: Number): void;
export function getGALLERY_MEDIA_PICKER_RESULT(): Number;
export function sendSaveToAlbumBroad(param0: string): void;
export function getClosePreviewImage(): Function1<any>;
export function openCameraForImage(param0: ChooseImageOptions, param1: boolean): void;
export function getChooseVideo(): Function1<any>;
export function getSaveVideoToPhotosAlbum(): Function1<any>;
export function getExif(param0: string, param1: GetImageInfoOptions, param2: Options): void;
export function getCompressVideo(): Function1<any>;
export function getCODE_CAMERA_ERROR(): Number;
export function setTakeCameraFunction(param0: Function3<any>): void;
export function getGetVideoInfo(): Function1<any>;
export function openAlbumForVideo(param0: ChooseVideoOptions, param1: Number, param2: Number, param3: boolean): void;
export function setDCIM_PATH(param0: string): void;
export function chooseMediaVideo(param0: ChooseVideoOptions): void;
export function getPreviewImage(): Function1<any>;
export function getVideoMetadata(param0: string): Object;
export function setTakeVideoFunction(param0: Function3<any>): void;
export function transcodeImage(param0: CompressImageOptions): void;
export function getGetImageInfo(): Function1<any>;
export function getOpenAlbumFunction(): Function3<any>;
export function getFileName(param0: string): string;
export function setCropFunction(param0: Function3<any>): void;
export function transcodeVideo(param0: CompressVideoOptions): void;
import SaveImageToPhotosAlbumSuccessCallback from './SaveImageToPhotosAlbumSuccessCallback';
export { SaveImageToPhotosAlbumSuccessCallback };
import ChooseImageOptions from './ChooseImageOptions';
export { ChooseImageOptions };
import ChooseImageCropOptions from './ChooseImageCropOptions';
export { ChooseImageCropOptions };
import CompressVideoOptions from './CompressVideoOptions';
export { CompressVideoOptions };
import SaveImageToPhotosAlbumOptions from './SaveImageToPhotosAlbumOptions';
export { SaveImageToPhotosAlbumOptions };
