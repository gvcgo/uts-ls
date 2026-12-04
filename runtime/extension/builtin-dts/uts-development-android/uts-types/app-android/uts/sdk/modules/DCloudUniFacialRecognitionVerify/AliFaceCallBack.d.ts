import Class from '../../../../java/lang/Class';
import StartFacialRecognitionVerifyOptions from '../../../../uts/sdk/modules/DCloudUniFacialRecognitionVerify/StartFacialRecognitionVerifyOptions';
export default class AliFaceCallBack implements com.alipay.face.api.ZIMCallback {
    public static class: Class<AliFaceCallBack>;
    public constructor(param0: StartFacialRecognitionVerifyOptions | undefined);
    public getFaceStyle(): StartFacialRecognitionVerifyOptions | undefined;
    public setFaceStyle(param0: StartFacialRecognitionVerifyOptions | undefined): void;
    public response(param0: com.alipay.face.api.ZIMResponse): boolean;
}
