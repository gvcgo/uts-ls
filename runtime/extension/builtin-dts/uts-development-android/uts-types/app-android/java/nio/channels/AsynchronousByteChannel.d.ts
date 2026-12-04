import Future from '../../../java/util/concurrent/Future';
import CompletionHandler from '../../../java/nio/channels/CompletionHandler';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import ByteBuffer from '../../../java/nio/ByteBuffer';
import AsynchronousChannel from '../../../java/nio/channels/AsynchronousChannel';
export default interface AsynchronousByteChannel extends AsynchronousChannel {
    write(param0: ByteBuffer): Future<any>;
    read<A>(param0: ByteBuffer, param1: Object, param2: CompletionHandler<any, any>): void;
    read(param0: ByteBuffer): Future<any>;
    write<A>(param0: ByteBuffer, param1: Object, param2: CompletionHandler<any, any>): void;
}
