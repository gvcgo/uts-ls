import Class from '../../../../java/lang/Class';
export default class AvailabilityCallback {
    public static class: Class<AvailabilityCallback>;
    public constructor();
    public onPhysicalCameraAvailable(param0: string, param1: string): void;
    public onCameraAvailable(param0: string): void;
    public onCameraUnavailable(param0: string): void;
    public onCameraAccessPrioritiesChanged(): void;
    public onPhysicalCameraUnavailable(param0: string, param1: string): void;
}
