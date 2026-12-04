import HttpURLConnection from '../../../../../java/net/HttpURLConnection';
import IOException from '../../../../../java/io/IOException';
import Class from '../../../../../java/lang/Class';
import InputStream from '../../../../../java/io/InputStream';
export default interface IEventReporterDelegate {
    httpExchangeFailed(param0: IOException): void;
    interpretResponseStream(param0: InputStream): InputStream;
    preConnect(param0: HttpURLConnection, param1: string): void;
    postConnect(): void;
}
