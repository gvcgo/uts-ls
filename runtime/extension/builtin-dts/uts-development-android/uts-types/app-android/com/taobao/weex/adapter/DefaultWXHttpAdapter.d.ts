import HttpURLConnection from '../../../../java/net/HttpURLConnection';
import OnHttpListener from '../../../../com/taobao/weex/adapter/IWXHttpAdapter/OnHttpListener';
import WXRequest from '../../../../com/taobao/weex/common/WXRequest';
import URL from '../../../../java/net/URL';
import IEventReporterDelegate from '../../../../com/taobao/weex/adapter/DefaultWXHttpAdapter/IEventReporterDelegate';
import Runnable from '../../../../java/lang/Runnable';
import IWXHttpAdapter from '../../../../com/taobao/weex/adapter/IWXHttpAdapter';
import Class from '../../../../java/lang/Class';
import ExecutorService from '../../../../java/util/concurrent/ExecutorService';
import InputStream from '../../../../java/io/InputStream';
export default class DefaultWXHttpAdapter implements IWXHttpAdapter {
    public static class: Class<DefaultWXHttpAdapter>;
    static IEventReporterDelegate: typeof IEventReporterDelegate;
    public constructor();
    public sendRequest(param0: WXRequest, param1: OnHttpListener): void;
    public getEventReporterDelegate(): IEventReporterDelegate;
    protected createConnection(param0: URL): HttpURLConnection;
}
