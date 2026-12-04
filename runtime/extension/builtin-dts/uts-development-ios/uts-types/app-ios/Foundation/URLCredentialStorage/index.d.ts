import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';

/**
 * The manager of a shared credentials cache.
 */
export class URLCredentialStorage extends ObjectiveC.NSObject{
    /**
     * The shared URL credential storage instance.
     */
    static shared: Foundation.URLCredentialStorage
    /**
     * Returns a dictionary containing the credentials for the specified protection space.
     * @paramLabel for
     */
    credentials(_for: Foundation.URLProtectionSpace): ;
    /**
     * The credentials for all available protection spaces.
     */
    allCredentials: 
    /**
     * Adds a credential to the credential storage for the specified protection space, on behalf of the specified task.
     * @paramLabel _
     * @paramLabel for
     */
    set(param1: Foundation.URLCredential, _for: Foundation.URLProtectionSpace): void;
    /**
     * Removes the specified credential from the credential storage for the specified protection space, on behalf of the given task and using the given options.
     * @paramLabel _
     * @paramLabel for
     */
    remove(param1: Foundation.URLCredential, _for: Foundation.URLProtectionSpace): void;
    /**
     * Removes the specified credential from the credential storage for the specified protection space, on behalf of the given task and using the given options.
     * @paramLabel _
     * @paramLabel for
     * @paramLabel options
     */
    remove(param1: Foundation.URLCredential, _for: Foundation.URLProtectionSpace, options: ): void;
    /**
     * Returns the default credential for the specified protection space.
     * @paramLabel for
     */
    defaultCredential(_for: Foundation.URLProtectionSpace): Foundation.URLCredential;
    /**
     * Sets the default credential for a given protection space, which is being accessed by the given task.
     * @paramLabel _
     * @paramLabel for
     */
    setDefaultCredential(param1: Foundation.URLCredential, _for: Foundation.URLProtectionSpace): void;
    constructor();
    /**
     * Gets a dictionary containing the credentials for the specified protection space, on behalf of the given task, and passes the dictionary to the provided completion handler.
     * @paramLabel for
     * @paramLabel task
     * @paramLabel completionHandler
     */
    getCredentials(_for: Foundation.URLProtectionSpace, task: Foundation.URLSessionTask, completionHandler: (param0: ())=> void): void;
    /**
     * Returns a dictionary containing the credentials for the specified protection space.
     * @paramLabel for
     * @paramLabel task
     */
    credentials(_for: Foundation.URLProtectionSpace, task: Foundation.URLSessionTask): ;
    /**
     * Adds a credential to the credential storage for the specified protection space, on behalf of the specified task.
     * @paramLabel _
     * @paramLabel for
     * @paramLabel task
     */
    set(param1: Foundation.URLCredential, _for: Foundation.URLProtectionSpace, task: Foundation.URLSessionTask): void;
    /**
     * Removes the specified credential from the credential storage for the specified protection space, on behalf of the given task and using the given options.
     * @paramLabel _
     * @paramLabel for
     * @paramLabel options
     * @paramLabel task
     */
    remove(param1: Foundation.URLCredential, _for: Foundation.URLProtectionSpace, options: , task: Foundation.URLSessionTask): void;
    /**
     * Gets the default credential for the specified protection space, which is being accessed by the given task, and passes it to the provided completion handler.
     * @paramLabel for
     * @paramLabel task
     * @paramLabel completionHandler
     */
    getDefaultCredential(_for: Foundation.URLProtectionSpace, task: Foundation.URLSessionTask, completionHandler: (param0: (Foundation.URLCredential))=> void): void;
    /**
     * Returns the default credential for the specified protection space.
     * @paramLabel for
     * @paramLabel task
     */
    defaultCredential(_for: Foundation.URLProtectionSpace, task: Foundation.URLSessionTask): Foundation.URLCredential;
    /**
     * Sets the default credential for a given protection space, which is being accessed by the given task.
     * @paramLabel _
     * @paramLabel for
     * @paramLabel task
     */
    setDefaultCredential(param1: Foundation.URLCredential, _for: Foundation.URLProtectionSpace, task: Foundation.URLSessionTask): void;
}