import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * The interface a file manager's delegate uses to intervene during operations or if an error occurs.
 */
export interface FileManagerDelegate<FileManagerDelegate> extends NSObjectProtocol{
    /**
     * Asks the delegate if the operation should continue after an error occurs while linking to the item at the specified path.
     * @paramLabel _
     * @paramLabel shouldCopyItemAtPath
     * @paramLabel toPath
     */
    fileManager<FileManagerDelegate>(param1: Foundation.FileManager, shouldCopyItemAtPath: Swift.String, toPath: Swift.String): Swift.Bool;
    /**
     * Asks the delegate if the operation should continue after an error occurs while linking to the item at the specified path.
     * @paramLabel _
     * @paramLabel shouldCopyItemAt
     * @paramLabel to
     */
    fileManager<FileManagerDelegate>(param1: Foundation.FileManager, shouldCopyItemAt: Foundation.URL, to: Foundation.URL): Swift.Bool;
    /**
     * Asks the delegate if the operation should continue after an error occurs while linking to the item at the specified path.
     * @paramLabel _
     * @paramLabel shouldProceedAfterError
     * @paramLabel copyingItemAtPath
     * @paramLabel toPath
     */
    fileManager<FileManagerDelegate>(param1: Foundation.FileManager, shouldProceedAfterError: Error, copyingItemAtPath: Swift.String, toPath: Swift.String): Swift.Bool;
    /**
     * Asks the delegate if the operation should continue after an error occurs while linking to the item at the specified path.
     * @paramLabel _
     * @paramLabel shouldProceedAfterError
     * @paramLabel copyingItemAt
     * @paramLabel to
     */
    fileManager<FileManagerDelegate>(param1: Foundation.FileManager, shouldProceedAfterError: Error, copyingItemAt: Foundation.URL, to: Foundation.URL): Swift.Bool;
    /**
     * Asks the delegate if the operation should continue after an error occurs while linking to the item at the specified path.
     * @paramLabel _
     * @paramLabel shouldMoveItemAtPath
     * @paramLabel toPath
     */
    fileManager<FileManagerDelegate>(param1: Foundation.FileManager, shouldMoveItemAtPath: Swift.String, toPath: Swift.String): Swift.Bool;
    /**
     * Asks the delegate if the operation should continue after an error occurs while linking to the item at the specified path.
     * @paramLabel _
     * @paramLabel shouldMoveItemAt
     * @paramLabel to
     */
    fileManager<FileManagerDelegate>(param1: Foundation.FileManager, shouldMoveItemAt: Foundation.URL, to: Foundation.URL): Swift.Bool;
    /**
     * Asks the delegate if the operation should continue after an error occurs while linking to the item at the specified path.
     * @paramLabel _
     * @paramLabel shouldProceedAfterError
     * @paramLabel movingItemAtPath
     * @paramLabel toPath
     */
    fileManager<FileManagerDelegate>(param1: Foundation.FileManager, shouldProceedAfterError: Error, movingItemAtPath: Swift.String, toPath: Swift.String): Swift.Bool;
    /**
     * Asks the delegate if the operation should continue after an error occurs while linking to the item at the specified path.
     * @paramLabel _
     * @paramLabel shouldProceedAfterError
     * @paramLabel movingItemAt
     * @paramLabel to
     */
    fileManager<FileManagerDelegate>(param1: Foundation.FileManager, shouldProceedAfterError: Error, movingItemAt: Foundation.URL, to: Foundation.URL): Swift.Bool;
    /**
     * Asks the delegate if the operation should continue after an error occurs while linking to the item at the specified path.
     * @paramLabel _
     * @paramLabel shouldLinkItemAtPath
     * @paramLabel toPath
     */
    fileManager<FileManagerDelegate>(param1: Foundation.FileManager, shouldLinkItemAtPath: Swift.String, toPath: Swift.String): Swift.Bool;
    /**
     * Asks the delegate if the operation should continue after an error occurs while linking to the item at the specified path.
     * @paramLabel _
     * @paramLabel shouldLinkItemAt
     * @paramLabel to
     */
    fileManager<FileManagerDelegate>(param1: Foundation.FileManager, shouldLinkItemAt: Foundation.URL, to: Foundation.URL): Swift.Bool;
    /**
     * Asks the delegate if the operation should continue after an error occurs while linking to the item at the specified path.
     * @paramLabel _
     * @paramLabel shouldProceedAfterError
     * @paramLabel linkingItemAtPath
     * @paramLabel toPath
     */
    fileManager<FileManagerDelegate>(param1: Foundation.FileManager, shouldProceedAfterError: Error, linkingItemAtPath: Swift.String, toPath: Swift.String): Swift.Bool;
    /**
     * Asks the delegate if the operation should continue after an error occurs while linking to the item at the specified path.
     * @paramLabel _
     * @paramLabel shouldProceedAfterError
     * @paramLabel linkingItemAt
     * @paramLabel to
     */
    fileManager<FileManagerDelegate>(param1: Foundation.FileManager, shouldProceedAfterError: Error, linkingItemAt: Foundation.URL, to: Foundation.URL): Swift.Bool;
    /**
     * Asks the delegate if the operation should continue after an error occurs while linking to the item at the specified path.
     * @paramLabel _
     * @paramLabel shouldRemoveItemAtPath
     */
    fileManager<FileManagerDelegate>(param1: Foundation.FileManager, shouldRemoveItemAtPath: Swift.String): Swift.Bool;
    /**
     * Asks the delegate if the operation should continue after an error occurs while linking to the item at the specified path.
     * @paramLabel _
     * @paramLabel shouldRemoveItemAt
     */
    fileManager<FileManagerDelegate>(param1: Foundation.FileManager, shouldRemoveItemAt: Foundation.URL): Swift.Bool;
    /**
     * Asks the delegate if the operation should continue after an error occurs while linking to the item at the specified path.
     * @paramLabel _
     * @paramLabel shouldProceedAfterError
     * @paramLabel removingItemAtPath
     */
    fileManager<FileManagerDelegate>(param1: Foundation.FileManager, shouldProceedAfterError: Error, removingItemAtPath: Swift.String): Swift.Bool;
    /**
     * Asks the delegate if the operation should continue after an error occurs while linking to the item at the specified path.
     * @paramLabel _
     * @paramLabel shouldProceedAfterError
     * @paramLabel removingItemAt
     */
    fileManager<FileManagerDelegate>(param1: Foundation.FileManager, shouldProceedAfterError: Error, removingItemAt: Foundation.URL): Swift.Bool;
}