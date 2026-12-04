import ServiceWorkerWebSettings from '../../android/webkit/ServiceWorkerWebSettings';
import Class from '../../java/lang/Class';
import ServiceWorkerClient from '../../android/webkit/ServiceWorkerClient';
export default class ServiceWorkerController {
    public static class: Class<ServiceWorkerController>;
    public constructor();
    public setServiceWorkerClient(param0: ServiceWorkerClient): void;
    public getServiceWorkerWebSettings(): ServiceWorkerWebSettings;
    public static getInstance(): ServiceWorkerController;
}
