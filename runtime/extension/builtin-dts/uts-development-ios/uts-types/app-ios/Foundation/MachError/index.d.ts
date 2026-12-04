import * as Darwin from 'Darwin';
import * as Swift from 'Swift';

/**
 * Describes an error in the Mach error domain.
 */
export class MachError{
    static errorDomain: Swift.String
    hashValue: Swift.Int
    static success: Darwin.MachErrorCode
    /**
     * Specified address is not currently valid.
     */
    static invalidAddress: Darwin.MachErrorCode
    /**
     * Specified memory is valid, but does not permit the required forms of access.
     */
    static protectionFailure: Darwin.MachErrorCode
    /**
     * The address range specified is already in use, or no address range of the size specified could be found.
     */
    static noSpace: Darwin.MachErrorCode
    /**
     * The function requested was not applicable to this type of argument, or an argument is invalid.
     */
    static invalidArgument: Darwin.MachErrorCode
    /**
     * The function could not be performed.  A catch-all.
     */
    static failure: Darwin.MachErrorCode
    /**
     * A system resource could not be allocated to fulfill this request.  This failure may not be permanent.
     */
    static resourceShortage: Darwin.MachErrorCode
    /**
     * The task in question does not hold receive rights for the port argument.
     */
    static notReceiver: Darwin.MachErrorCode
    /**
     * Bogus access restriction.
     */
    static noAccess: Darwin.MachErrorCode
    /**
     * During a page fault, the target address refers to a memory object that has been destroyed.  This failure is permanent.
     */
    static memoryFailure: Darwin.MachErrorCode
    /**
     * During a page fault, the memory object indicated that the data could not be returned.  This failure may be temporary; future attempts to access this same data may succeed, as defined by the memory object.
     */
    static memoryError: Darwin.MachErrorCode
    /**
     * The receive right is already a member of the portset.
     */
    static alreadyInSet: Darwin.MachErrorCode
    /**
     * The receive right is not a member of a port set.
     */
    static notInSet: Darwin.MachErrorCode
    /**
     * The name already denotes a right in the task.
     */
    static nameExists: Darwin.MachErrorCode
    /**
     * The operation was aborted.  Ipc code will catch this and reflect it as a message error.
     */
    static aborted: Darwin.MachErrorCode
    /**
     * The name doesn’t denote a right in the task.
     */
    static invalidName: Darwin.MachErrorCode
    /**
     * Target task isn’t an active task.
     */
    static invalidTask: Darwin.MachErrorCode
    /**
     * The name denotes a right, but not an appropriate right.
     */
    static invalidRight: Darwin.MachErrorCode
    /**
     * A blatant range error.
     */
    static invalidValue: Darwin.MachErrorCode
    /**
     * Operation would overflow limit on user-references.
     */
    static userReferencesOverflow: Darwin.MachErrorCode
    /**
     * The supplied (port) capability is improper.
     */
    static invalidCapability: Darwin.MachErrorCode
    /**
     * The task already has send or receive rights for the port under another name.
     */
    static rightExists: Darwin.MachErrorCode
    /**
     * Target host isn’t actually a host.
     */
    static invalidHost: Darwin.MachErrorCode
    /**
     * An attempt was made to supply “precious” data for memory that is already present in a memory object.
     */
    static memoryPresent: Darwin.MachErrorCode
    /**
     * A page was requested of a memory manager via memory_object_data_request for an object using a MEMORY_OBJECT_COPY_CALL strategy, with the VM_PROT_WANTS_COPY flag being used to specify that the page desired is for a copy of the object, and the memory manager has detected the page was pushed into a copy of the object while the kernel was walking the shadow chain from the copy to the object. This error code is delivered via memory_object_data_error and is handled by the kernel (it forces the kernel to restart the fault). It will not be seen by users.
     */
    static memoryDataMoved: Darwin.MachErrorCode
    /**
     * A strategic copy was attempted of an object upon which a quicker copy is now possible.  The caller should retry the copy using vm_object_copy_quickly. This error code is seen only by the kernel.
     */
    static memoryRestartCopy: Darwin.MachErrorCode
    /**
     * An argument applied to assert processor set privilege was not a processor set control port.
     */
    static invalidProcessorSet: Darwin.MachErrorCode
    /**
     * The specified scheduling attributes exceed the thread’s limits.
     */
    static policyLimit: Darwin.MachErrorCode
    /**
     * The specified scheduling policy is not currently enabled for the processor set.
     */
    static invalidPolicy: Darwin.MachErrorCode
    /**
     * The external memory manager failed to initialize the memory object.
     */
    static invalidObject: Darwin.MachErrorCode
    /**
     * A thread is attempting to wait for an event for which there is already a waiting thread.
     */
    static alreadyWaiting: Darwin.MachErrorCode
    /**
     * An attempt was made to destroy the default processor set.
     */
    static defaultSet: Darwin.MachErrorCode
    /**
     * An attempt was made to fetch an exception port that is protected, or to abort a thread while processing a protected exception.
     */
    static exceptionProtected: Darwin.MachErrorCode
    /**
     * A ledger was required but not supplied.
     */
    static invalidLedger: Darwin.MachErrorCode
    /**
     * The port was not a memory cache control port.
     */
    static invalidMemoryControl: Darwin.MachErrorCode
    /**
     * An argument supplied to assert security privilege was not a host security port.
     */
    static invalidSecurity: Darwin.MachErrorCode
    /**
     * thread_depress_abort was called on a thread which was not currently depressed.
     */
    static notDepressed: Darwin.MachErrorCode
    /**
     * Object has been terminated and is no longer available.
     */
    static terminated: Darwin.MachErrorCode
    /**
     * Lock set has been destroyed and is no longer available.
     */
    static lockSetDestroyed: Darwin.MachErrorCode
    /**
     * The thread holding the lock terminated before releasing the lock.
     */
    static lockUnstable: Darwin.MachErrorCode
    /**
     * The lock is already owned by another thread.
     */
    static lockOwned: Darwin.MachErrorCode
    /**
     * The lock is already owned by the calling thread.
     */
    static lockOwnedSelf: Darwin.MachErrorCode
    /**
     * Semaphore has been destroyed and is no longer available.
     */
    static semaphoreDestroyed: Darwin.MachErrorCode
    /**
     * Return from RPC indicating the target server was terminated before it successfully replied.
     */
    static rpcServerTerminated: Darwin.MachErrorCode
    /**
     * Terminate an orphaned activation.
     */
    static rpcTerminateOrphan: Darwin.MachErrorCode
    /**
     * Allow an orphaned activation to continue executing.
     */
    static rpcContinueOrphan: Darwin.MachErrorCode
    /**
     * Empty thread activation (No thread linked to it).
     */
    static notSupported: Darwin.MachErrorCode
    /**
     * Remote node down or inaccessible.
     */
    static nodeDown: Darwin.MachErrorCode
    /**
     * A signalled thread was not actually waiting.
     */
    static notWaiting: Darwin.MachErrorCode
    /**
     * Some thread-oriented operation (semaphore_wait) timed out.
     */
    static operationTimedOut: Darwin.MachErrorCode
    /**
     * During a page fault, indicates that the page was rejected as a result of a signature check.
     */
    static codesignError: Darwin.MachErrorCode
    /**
     * The requested property cannot be changed at this time.
     */
    static policyStatic: Darwin.MachErrorCode
}