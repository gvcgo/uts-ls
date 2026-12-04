import Class from '../../../../java/lang/Class';
export default class ConnectionCallback {
    public static class: Class<ConnectionCallback>;
    public constructor();
    public onConnectionSuspended(): void;
    public onConnected(): void;
    public onConnectionFailed(): void;
}
