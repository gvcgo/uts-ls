import * as Darwin from 'Darwin';
import * as Swift from 'Swift';

/**
 * Describes an error in the POSIX error domain.
 */
export class POSIXError{
    static errorDomain: Swift.String
    hashValue: Swift.Int
    static EPERM: Darwin.POSIXErrorCode
    /**
     * No such file or directory.
     */
    static ENOENT: Darwin.POSIXErrorCode
    /**
     * No such process.
     */
    static ESRCH: Darwin.POSIXErrorCode
    /**
     * Interrupted system call.
     */
    static EINTR: Darwin.POSIXErrorCode
    /**
     * Input/output error.
     */
    static EIO: Darwin.POSIXErrorCode
    /**
     * Device not configured.
     */
    static ENXIO: Darwin.POSIXErrorCode
    /**
     * Argument list too long.
     */
    static E2BIG: Darwin.POSIXErrorCode
    /**
     * Exec format error.
     */
    static ENOEXEC: Darwin.POSIXErrorCode
    /**
     * Bad file descriptor.
     */
    static EBADF: Darwin.POSIXErrorCode
    /**
     * No child processes.
     */
    static ECHILD: Darwin.POSIXErrorCode
    /**
     * Resource deadlock avoided.
     */
    static EDEADLK: Darwin.POSIXErrorCode
    /**
     * Cannot allocate memory.
     */
    static ENOMEM: Darwin.POSIXErrorCode
    /**
     * Permission denied.
     */
    static EACCES: Darwin.POSIXErrorCode
    /**
     * Bad address.
     */
    static EFAULT: Darwin.POSIXErrorCode
    /**
     * Block device required.
     */
    static ENOTBLK: Darwin.POSIXErrorCode
    /**
     * Device / Resource busy.
     */
    static EBUSY: Darwin.POSIXErrorCode
    /**
     * File exists.
     */
    static EEXIST: Darwin.POSIXErrorCode
    /**
     * Cross-device link.
     */
    static EXDEV: Darwin.POSIXErrorCode
    /**
     * Operation not supported by device.
     */
    static ENODEV: Darwin.POSIXErrorCode
    /**
     * Not a directory.
     */
    static ENOTDIR: Darwin.POSIXErrorCode
    /**
     * Is a directory.
     */
    static EISDIR: Darwin.POSIXErrorCode
    /**
     * Invalid argument.
     */
    static EINVAL: Darwin.POSIXErrorCode
    /**
     * Too many open files in system.
     */
    static ENFILE: Darwin.POSIXErrorCode
    /**
     * Too many open files.
     */
    static EMFILE: Darwin.POSIXErrorCode
    /**
     * Inappropriate ioctl for device.
     */
    static ENOTTY: Darwin.POSIXErrorCode
    /**
     * Text file busy.
     */
    static ETXTBSY: Darwin.POSIXErrorCode
    /**
     * File too large.
     */
    static EFBIG: Darwin.POSIXErrorCode
    /**
     * No space left on device.
     */
    static ENOSPC: Darwin.POSIXErrorCode
    /**
     * Illegal seek.
     */
    static ESPIPE: Darwin.POSIXErrorCode
    /**
     * Read-only file system.
     */
    static EROFS: Darwin.POSIXErrorCode
    /**
     * Too many links.
     */
    static EMLINK: Darwin.POSIXErrorCode
    /**
     * Broken pipe.
     */
    static EPIPE: Darwin.POSIXErrorCode
    /**
     * math software. Numerical argument out of domain.
     */
    static EDOM: Darwin.POSIXErrorCode
    /**
     * Result too large.
     */
    static ERANGE: Darwin.POSIXErrorCode
    /**
     * non-blocking and interrupt i/o. Resource temporarily unavailable.
     */
    static EAGAIN: Darwin.POSIXErrorCode
    /**
     * Operation would block.
     */
    static EWOULDBLOCK: Darwin.POSIXErrorCode
    /**
     * Operation now in progress.
     */
    static EINPROGRESS: Darwin.POSIXErrorCode
    /**
     * Operation already in progress.
     */
    static EALREADY: Darwin.POSIXErrorCode
    /**
     * ipc/network software – argument errors. Socket operation on non-socket.
     */
    static ENOTSOCK: Darwin.POSIXErrorCode
    /**
     * Destination address required.
     */
    static EDESTADDRREQ: Darwin.POSIXErrorCode
    /**
     * Message too long.
     */
    static EMSGSIZE: Darwin.POSIXErrorCode
    /**
     * Protocol wrong type for socket.
     */
    static EPROTOTYPE: Darwin.POSIXErrorCode
    /**
     * Protocol not available.
     */
    static ENOPROTOOPT: Darwin.POSIXErrorCode
    /**
     * Protocol not supported.
     */
    static EPROTONOSUPPORT: Darwin.POSIXErrorCode
    /**
     * Socket type not supported.
     */
    static ESOCKTNOSUPPORT: Darwin.POSIXErrorCode
    /**
     * Operation not supported.
     */
    static ENOTSUP: Darwin.POSIXErrorCode
    /**
     * Protocol family not supported.
     */
    static EPFNOSUPPORT: Darwin.POSIXErrorCode
    /**
     * Address family not supported by protocol family.
     */
    static EAFNOSUPPORT: Darwin.POSIXErrorCode
    /**
     * Address already in use.
     */
    static EADDRINUSE: Darwin.POSIXErrorCode
    /**
     * Can’t assign requested address.
     */
    static EADDRNOTAVAIL: Darwin.POSIXErrorCode
    /**
     * ipc/network software – operational errors Network is down.
     */
    static ENETDOWN: Darwin.POSIXErrorCode
    /**
     * Network is unreachable.
     */
    static ENETUNREACH: Darwin.POSIXErrorCode
    /**
     * Network dropped connection on reset.
     */
    static ENETRESET: Darwin.POSIXErrorCode
    /**
     * Software caused connection abort.
     */
    static ECONNABORTED: Darwin.POSIXErrorCode
    /**
     * Connection reset by peer.
     */
    static ECONNRESET: Darwin.POSIXErrorCode
    /**
     * No buffer space available.
     */
    static ENOBUFS: Darwin.POSIXErrorCode
    /**
     * Socket is already connected.
     */
    static EISCONN: Darwin.POSIXErrorCode
    /**
     * Socket is not connected.
     */
    static ENOTCONN: Darwin.POSIXErrorCode
    /**
     * Can’t send after socket shutdown.
     */
    static ESHUTDOWN: Darwin.POSIXErrorCode
    /**
     * Too many references: can’t splice.
     */
    static ETOOMANYREFS: Darwin.POSIXErrorCode
    /**
     * Operation timed out.
     */
    static ETIMEDOUT: Darwin.POSIXErrorCode
    /**
     * Connection refused.
     */
    static ECONNREFUSED: Darwin.POSIXErrorCode
    /**
     * Too many levels of symbolic links.
     */
    static ELOOP: Darwin.POSIXErrorCode
    /**
     * File name too long.
     */
    static ENAMETOOLONG: Darwin.POSIXErrorCode
    /**
     * Host is down.
     */
    static EHOSTDOWN: Darwin.POSIXErrorCode
    /**
     * No route to host.
     */
    static EHOSTUNREACH: Darwin.POSIXErrorCode
    /**
     * Directory not empty.
     */
    static ENOTEMPTY: Darwin.POSIXErrorCode
    /**
     * quotas & mush. Too many processes.
     */
    static EPROCLIM: Darwin.POSIXErrorCode
    /**
     * Too many users.
     */
    static EUSERS: Darwin.POSIXErrorCode
    /**
     * Disc quota exceeded.
     */
    static EDQUOT: Darwin.POSIXErrorCode
    /**
     * Network File System. Stale NFS file handle.
     */
    static ESTALE: Darwin.POSIXErrorCode
    /**
     * Too many levels of remote in path.
     */
    static EREMOTE: Darwin.POSIXErrorCode
    /**
     * RPC struct is bad.
     */
    static EBADRPC: Darwin.POSIXErrorCode
    /**
     * RPC version wrong.
     */
    static ERPCMISMATCH: Darwin.POSIXErrorCode
    /**
     * RPC prog. not avail.
     */
    static EPROGUNAVAIL: Darwin.POSIXErrorCode
    /**
     * Program version wrong.
     */
    static EPROGMISMATCH: Darwin.POSIXErrorCode
    /**
     * Bad procedure for program.
     */
    static EPROCUNAVAIL: Darwin.POSIXErrorCode
    /**
     * No locks available.
     */
    static ENOLCK: Darwin.POSIXErrorCode
    /**
     * Function not implemented.
     */
    static ENOSYS: Darwin.POSIXErrorCode
    /**
     * Inappropriate file type or format.
     */
    static EFTYPE: Darwin.POSIXErrorCode
    /**
     * Authentication error.
     */
    static EAUTH: Darwin.POSIXErrorCode
    /**
     * Need authenticator.
     */
    static ENEEDAUTH: Darwin.POSIXErrorCode
    /**
     * Intelligent device errors. Device power is off.
     */
    static EPWROFF: Darwin.POSIXErrorCode
    /**
     * Device error, for example paper out.
     */
    static EDEVERR: Darwin.POSIXErrorCode
    /**
     * Value too large to be stored in data type.
     */
    static EOVERFLOW: Darwin.POSIXErrorCode
    /**
     * Program loading errors. Bad executable.
     */
    static EBADEXEC: Darwin.POSIXErrorCode
    /**
     * Bad CPU type in executable.
     */
    static EBADARCH: Darwin.POSIXErrorCode
    /**
     * Shared library version mismatch.
     */
    static ESHLIBVERS: Darwin.POSIXErrorCode
    /**
     * Malformed Macho file.
     */
    static EBADMACHO: Darwin.POSIXErrorCode
    /**
     * Operation canceled.
     */
    static ECANCELED: Darwin.POSIXErrorCode
    /**
     * Identifier removed.
     */
    static EIDRM: Darwin.POSIXErrorCode
    /**
     * No message of desired type.
     */
    static ENOMSG: Darwin.POSIXErrorCode
    /**
     * Illegal byte sequence.
     */
    static EILSEQ: Darwin.POSIXErrorCode
    /**
     * Attribute not found.
     */
    static ENOATTR: Darwin.POSIXErrorCode
    /**
     * Bad message.
     */
    static EBADMSG: Darwin.POSIXErrorCode
    /**
     * Reserved.
     */
    static EMULTIHOP: Darwin.POSIXErrorCode
    /**
     * No message available on STREAM.
     */
    static ENODATA: Darwin.POSIXErrorCode
    /**
     * Reserved.
     */
    static ENOLINK: Darwin.POSIXErrorCode
    /**
     * No STREAM resources.
     */
    static ENOSR: Darwin.POSIXErrorCode
    /**
     * Not a STREAM.
     */
    static ENOSTR: Darwin.POSIXErrorCode
    /**
     * Protocol error.
     */
    static EPROTO: Darwin.POSIXErrorCode
    /**
     * STREAM ioctl timeout.
     */
    static ETIME: Darwin.POSIXErrorCode
    /**
     * No such policy registered.
     */
    static ENOPOLICY: Darwin.POSIXErrorCode
    /**
     * State not recoverable.
     */
    static ENOTRECOVERABLE: Darwin.POSIXErrorCode
    /**
     * Previous owner died.
     */
    static EOWNERDEAD: Darwin.POSIXErrorCode
    /**
     * Interface output queue is full.
     */
    static EQFULL: Darwin.POSIXErrorCode
}