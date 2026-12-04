import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A representation of the code and resources stored in a bundle directory on disk. 
 */
export class Bundle extends ObjectiveC.NSObject{
    /**
     * Returns the bundle object that contains the current executable.
     */
    static main: Foundation.Bundle
    /**
     * Returns an 
 object initialized to correspond to the specified directory.
     * @paramLabel path
     */
    constructor(path: Swift.String);
    /**
     * Returns an 
 object initialized to correspond to the specified directory.
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    /**
     * Returns an 
 object initialized to correspond to the specified directory.
     * @paramLabel for
     */
    constructor(_for: Swift.AnyObject.Type);
    /**
     * Returns an 
 object initialized to correspond to the specified directory.
     * @paramLabel identifier
     */
    constructor(identifier: Swift.String);
    /**
     * Returns an array of all the application’s non-framework bundles.
     */
    static allBundles: Foundation.Bundle[]
    /**
     * Returns an array of all of the application’s bundles that represent frameworks.
     */
    static allFrameworks: Foundation.Bundle[]
    /**
     * Dynamically loads the bundle’s executable code into a running program, if the code has not already been loaded.
     */
    load(): Swift.Bool;
    /**
     * The load status of a bundle.
     */
    isLoaded: Swift.Bool
    /**
     * Unloads the code associated with the receiver. 
     */
    unload(): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether the bundle’s executable code could be loaded successfully. 
     */
    preflight(): void;
    /**
     * Loads the bundle’s executable code and returns any errors.
     */
    loadAndReturnError(): void;
    /**
     * The full URL of the receiver’s bundle directory.
     */
    bundleURL: Foundation.URL
    /**
     * The file URL of the bundle’s subdirectory containing resource files.
     */
    resourceURL: Foundation.URL
    /**
     * The file URL of the receiver's executable file.
     */
    executableURL: Foundation.URL
    /**
     * Returns the file URL of the executable with the specified name in the receiver’s bundle.
     * @paramLabel forAuxiliaryExecutable
     */
    url(forAuxiliaryExecutable: Swift.String): Foundation.URL;
    /**
     * The file URL of the bundle’s subdirectory containing private frameworks.
     */
    privateFrameworksURL: Foundation.URL
    /**
     * The file URL of the receiver's subdirectory containing shared frameworks.
     */
    sharedFrameworksURL: Foundation.URL
    /**
     * The file URL of the bundle’s subdirectory containing shared support files.
     */
    sharedSupportURL: Foundation.URL
    /**
     * The file URL of the receiver's subdirectory containing plug-ins.
     */
    builtInPlugInsURL: Foundation.URL
    /**
     * The file URL for the bundle’s App Store receipt.
     */
    appStoreReceiptURL: Foundation.URL
    /**
     * The full pathname of the receiver’s bundle directory.
     */
    bundlePath: Swift.String
    /**
     * The full pathname of the bundle’s subdirectory containing resources.
     */
    resourcePath: Swift.String
    /**
     * The full pathname of the receiver's executable file.
     */
    executablePath: Swift.String
    /**
     * Returns the full pathname of the executable with the specified name in the receiver’s bundle.
     * @paramLabel forAuxiliaryExecutable
     */
    path(forAuxiliaryExecutable: Swift.String): Swift.String;
    /**
     * The full pathname of the bundle’s subdirectory containing private frameworks.
     */
    privateFrameworksPath: Swift.String
    /**
     * The full pathname of the bundle’s subdirectory containing shared frameworks.
     */
    sharedFrameworksPath: Swift.String
    /**
     * The full pathname of the bundle’s subdirectory containing shared support files.
     */
    sharedSupportPath: Swift.String
    /**
     * The full pathname of the receiver's subdirectory containing plug-ins.
     */
    builtInPlugInsPath: Swift.String
    /**
     * Returns the file URL of the executable with the specified name in the receiver’s bundle.
     * @paramLabel forResource
     * @paramLabel withExtension
     * @paramLabel subdirectory
     * @paramLabel in
     */
    static url(forResource: Swift.String, withExtension: Swift.String, subdirectory: Swift.String, _in: Foundation.URL): Foundation.URL;
    /**
     * Returns an array containing the file URLs for all bundle resources having the specified filename extension, residing in the specified resource subdirectory, within the specified bundle.
     * @paramLabel forResourcesWithExtension
     * @paramLabel subdirectory
     * @paramLabel in
     */
    static urls(forResourcesWithExtension: Swift.String, subdirectory: Swift.String, _in: Foundation.URL): Foundation.URL[];
    /**
     * Returns the file URL of the executable with the specified name in the receiver’s bundle.
     * @paramLabel forResource
     * @paramLabel withExtension
     */
    url(forResource: Swift.String, withExtension: Swift.String): Foundation.URL;
    /**
     * Returns the file URL of the executable with the specified name in the receiver’s bundle.
     * @paramLabel forResource
     * @paramLabel withExtension
     * @paramLabel subdirectory
     */
    url(forResource: Swift.String, withExtension: Swift.String, subdirectory: Swift.String): Foundation.URL;
    /**
     * Returns the file URL of the executable with the specified name in the receiver’s bundle.
     * @paramLabel forResource
     * @paramLabel withExtension
     * @paramLabel subdirectory
     * @paramLabel localization
     */
    url(forResource: Swift.String, withExtension: Swift.String, subdirectory: Swift.String, localization: Swift.String): Foundation.URL;
    /**
     * Returns an array containing the file URLs for all bundle resources having the specified filename extension, residing in the specified resource subdirectory, within the specified bundle.
     * @paramLabel forResourcesWithExtension
     * @paramLabel subdirectory
     */
    urls(forResourcesWithExtension: Swift.String, subdirectory: Swift.String): Foundation.URL[];
    /**
     * Returns an array containing the file URLs for all bundle resources having the specified filename extension, residing in the specified resource subdirectory, within the specified bundle.
     * @paramLabel forResourcesWithExtension
     * @paramLabel subdirectory
     * @paramLabel localization
     */
    urls(forResourcesWithExtension: Swift.String, subdirectory: Swift.String, localization: Swift.String): Foundation.URL[];
    /**
     * Returns the full pathname of the executable with the specified name in the receiver’s bundle.
     * @paramLabel forResource
     * @paramLabel ofType
     * @paramLabel inDirectory
     */
    static path(forResource: Swift.String, ofType: Swift.String, inDirectory: Swift.String): Swift.String;
    /**
     * Returns an array containing the pathnames for all bundle resources having the specified extension and residing in the bundle directory at the specified path.
     * @paramLabel forResourcesOfType
     * @paramLabel inDirectory
     */
    static paths(forResourcesOfType: Swift.String, inDirectory: Swift.String): Swift.String[];
    /**
     * Returns the full pathname of the executable with the specified name in the receiver’s bundle.
     * @paramLabel forResource
     * @paramLabel ofType
     */
    path(forResource: Swift.String, ofType: Swift.String): Swift.String;
    /**
     * Returns the full pathname of the executable with the specified name in the receiver’s bundle.
     * @paramLabel forResource
     * @paramLabel ofType
     * @paramLabel inDirectory
     */
    path(forResource: Swift.String, ofType: Swift.String, inDirectory: Swift.String): Swift.String;
    /**
     * Returns the full pathname of the executable with the specified name in the receiver’s bundle.
     * @paramLabel forResource
     * @paramLabel ofType
     * @paramLabel inDirectory
     * @paramLabel forLocalization
     */
    path(forResource: Swift.String, ofType: Swift.String, inDirectory: Swift.String, forLocalization: Swift.String): Swift.String;
    /**
     * Returns an array containing the pathnames for all bundle resources having the specified extension and residing in the bundle directory at the specified path.
     * @paramLabel forResourcesOfType
     * @paramLabel inDirectory
     */
    paths(forResourcesOfType: Swift.String, inDirectory: Swift.String): Swift.String[];
    /**
     * Returns an array containing the pathnames for all bundle resources having the specified extension and residing in the bundle directory at the specified path.
     * @paramLabel forResourcesOfType
     * @paramLabel inDirectory
     * @paramLabel forLocalization
     */
    paths(forResourcesOfType: Swift.String, inDirectory: Swift.String, forLocalization: Swift.String): Swift.String[];
    /**
     * Returns a localized version of the string designated by the specified key and residing in the specified table.
     * @paramLabel forKey
     * @paramLabel value
     * @paramLabel table
     */
    localizedString(forKey: Swift.String, value: Swift.String, table: Swift.String): Swift.String;
    /**
     * The receiver’s bundle identifier.
     */
    bundleIdentifier: Swift.String
    /**
     * A dictionary, constructed from the bundle’s 
 file, that contains information about the receiver.
     */
    infoDictionary: 
    /**
     * A dictionary with the keys from the bundle’s localized property list.
     */
    localizedInfoDictionary: 
    /**
     * Returns the value associated with the specified key in the receiver's information property list.
     * @paramLabel forInfoDictionaryKey
     */
    object(forInfoDictionaryKey: Swift.String): any;
    /**
     * Returns the 
 object for the specified name.
     * @paramLabel _
     */
    classNamed(param1: Swift.String): Swift.AnyObject.Type;
    /**
     * The bundle’s principal class.
     */
    principalClass: Swift.AnyObject.Type
    /**
     * An ordered list of preferred localizations contained in the bundle.
     */
    preferredLocalizations: Swift.String[]
    /**
     * A list of all the localizations contained in the bundle.
     */
    localizations: Swift.String[]
    /**
     * The localization for the development language.
     */
    developmentLocalization: Swift.String
    /**
     * Returns locale identifiers for which a bundle would provide localized content, given a specified list of candidates for a user's language preferences.
     * @paramLabel from
     */
    static preferredLocalizations(from: Swift.String[]): Swift.String[];
    /**
     * Returns locale identifiers for which a bundle would provide localized content, given a specified list of candidates for a user's language preferences.
     * @paramLabel from
     * @paramLabel forPreferences
     */
    static preferredLocalizations(from: Swift.String[], forPreferences: Swift.String[]): Swift.String[];
    /**
     * An array of numbers indicating the architecture types supported by the bundle’s executable.
     */
    executableArchitectures: Foundation.NSNumber[]
    /**
     * Returns an 
 object initialized to correspond to the specified directory.
     */
    constructor();
    /**
     * A notification that lets observers know when classes are dynamically loaded.
     */
    static didLoadNotification: Foundation.NSNotification.Name
    /**
     * A hint to the system of the relative order for purging tagged sets of resources in the bundle.
     * @paramLabel _
     * @paramLabel forTags
     */
    setPreservationPriority(param1: Swift.Double, forTags: Swift.Set<Swift.String>): void;
    /**
     * Returns the current preservation priority for the specified tag.
     * @paramLabel forTag
     */
    preservationPriority(forTag: Swift.String): Swift.Double;
}