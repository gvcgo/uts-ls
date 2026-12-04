export * from "./DetectedValues"
export * from "./DetectionPattern"
export * from "./Name"
export * from "./OptionsKey"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An object that helps a user share data from one place to another within your app, and from your app to other apps. 
 */
export class UIPasteboard extends ObjectiveC.NSObject{
    /**
     * Returns the systemwide general pasteboard, which is used for general copy-paste operations
     */
    static general: UIKit.UIPasteboard
    /**
     * Returns a pasteboard identified by name, optionally creating it if it doesn’t exist.
     * @paramLabel name
     * @paramLabel create
     */
    constructor(name: UIKit.UIPasteboard.Name, create: Swift.Bool);
    /**
     * Returns an app pasteboard identified by a unique system-generated name.
     */
    static withUniqueName(): UIKit.UIPasteboard;
    /**
     * The name of the pasteboard.
     */
    name: UIKit.UIPasteboard.Name
    /**
     * Invalidates the designated app pasteboard.
     * @paramLabel withName
     */
    static remove(withName: UIKit.UIPasteboard.Name): void;
    isPersistent: Swift.Bool
    /**
     * @paramLabel _
     */
    setPersistent(param1: Swift.Bool): void;
    /**
     * The number of times the pasteboard’s contents have changed.
     */
    changeCount: Swift.Int
    /**
     * An array of item providers for the pasteboard.
     */
    itemProviders: Foundation.NSItemProvider[]
    /**
     * Sets and configures an explicit array of item providers for the pasteboard.
     * @paramLabel _
     * @paramLabel localOnly
     * @paramLabel expirationDate
     */
    setItemProviders(param1: Foundation.NSItemProvider[], localOnly: Swift.Bool, expirationDate: Foundation.Date): void;
    /**
     * Sets and configures an array of item providers for the pasteboard, based on a specified array of objects.
     * @paramLabel _
     */
    setObjects(param1: Foundation.NSItemProviderWriting[]): void;
    /**
     * Sets and configures an array of item providers for the pasteboard, based on a specified array of objects.
     * @paramLabel _
     * @paramLabel localOnly
     * @paramLabel expirationDate
     */
    setObjects(param1: Foundation.NSItemProviderWriting[], localOnly: Swift.Bool, expirationDate: Foundation.Date): void;
    /**
     * Returns the types of the first item on the pasteboard.
     */
    types: Swift.String[]
    /**
     * Returns whether the specified pasteboard items contain data of the given representation types.
     * @paramLabel pasteboardTypes
     */
    contains(pasteboardTypes: Swift.String[]): Swift.Bool;
    /**
     * Returns the data objects in the indicated pasteboard items that have the given representation type.
     * @paramLabel forPasteboardType
     */
    data(forPasteboardType: Swift.String): Foundation.Data;
    /**
     * Returns an object in the pasteboard for the given representation type.
     * @paramLabel forPasteboardType
     */
    value(forPasteboardType: Swift.String): any;
    /**
     * Puts an object in the pasteboard for the specified representation type.
     * @paramLabel _
     * @paramLabel forPasteboardType
     */
    setValue(param1: any, forPasteboardType: Swift.String): void;
    /**
     * Puts data in the pasteboard for the specified representation type.
     * @paramLabel _
     * @paramLabel forPasteboardType
     */
    setData(param1: Foundation.Data, forPasteboardType: Swift.String): void;
    /**
     * Returns the number of items in the pasteboard
     */
    numberOfItems: Swift.Int
    /**
     * Returns an array of representation types for each specified pasteboard item.
     * @paramLabel forItemSet
     */
    types(forItemSet: Foundation.IndexSet): Swift.String[][];
    /**
     * Returns whether the specified pasteboard items contain data of the given representation types.
     * @paramLabel pasteboardTypes
     * @paramLabel inItemSet
     */
    contains(pasteboardTypes: Swift.String[], inItemSet: Foundation.IndexSet): Swift.Bool;
    /**
     * Returns an index set identifying pasteboard items having the specified representation types.
     * @paramLabel withPasteboardTypes
     */
    itemSet(withPasteboardTypes: Swift.String[]): Foundation.IndexSet;
    /**
     * Returns the objects in the indicated pasteboard items that have the given representation type.
     * @paramLabel forPasteboardType
     * @paramLabel inItemSet
     */
    values(forPasteboardType: Swift.String, inItemSet: Foundation.IndexSet): any[];
    /**
     * Returns the data objects in the indicated pasteboard items that have the given representation type.
     * @paramLabel forPasteboardType
     * @paramLabel inItemSet
     */
    data(forPasteboardType: Swift.String, inItemSet: Foundation.IndexSet): Foundation.Data[];
    /**
     * The pasteboard items on the pasteboard.
     */
    items: []
    /**
     * Appends pasteboard items to the current contents of the pasteboard.
     * @paramLabel _
     */
    addItems(param1: []): void;
    /**
     * Adds an array of items to a pasteboard, and sets privacy options for all the items on the pasteboard.
     * @paramLabel _
     * @paramLabel options
     */
    setItems(param1: [], options: ): void;
    /**
     * The string value of the first pasteboard item.
     */
    string: Swift.String
    /**
     * An array of strings in all pasteboard items.
     */
    strings: Swift.String[]
    /**
     * The URL object of the first pasteboard item.
     */
    url: Foundation.URL
    /**
     * An array of URL objects in all pasteboard items.
     */
    urls: Foundation.URL[]
    /**
     * The image object of the first pasteboard item.
     */
    image: UIKit.UIImage
    /**
     * An array of image objects in all pasteboard items.
     */
    images: UIKit.UIImage[]
    /**
     * The color object of the first pasteboard item.
     */
    color: UIKit.UIColor
    /**
     * An array of color objects in all pasteboard items.
     */
    colors: UIKit.UIColor[]
    /**
     * Returns a Boolean value indicating whether or not the 
 property contains a nonempty array.
     */
    hasStrings: Swift.Bool
    /**
     * Returns a Boolean value indicating whether or not the 
 property contains a nonempty array.
     */
    hasURLs: Swift.Bool
    /**
     * Returns a Boolean value indicating whether or not the 
 property contains a nonempty array.
     */
    hasImages: Swift.Bool
    /**
     * Returns a Boolean value indicating whether or not the 
 property contains a nonempty array.
     */
    hasColors: Swift.Bool
    /**
     * Returns a pasteboard identified by name, optionally creating it if it doesn’t exist.
     */
    constructor();
    /**
     * Posted by a pasteboard object when its contents change.
     */
    static changedNotification: Foundation.NSNotification.Name
    /**
     * With the notification named 
, use this key to access the added representation types. These types are stored as an array in the notification’s 
 dictionary. 
     */
    static changedTypesAddedUserInfoKey: Swift.String
    /**
     * With the notification named 
, use this key to access the removed representation types. These types are stored as an array in the notification’s 
 dictionary.
     */
    static changedTypesRemovedUserInfoKey: Swift.String
    /**
     * Posted by a pasteboard object just before an app removes it.
     */
    static removedNotification: Foundation.NSNotification.Name
    /**
     * An array of pasteboard-item representation types for string-type uniform type identifiers (UTIs), including the 
 and 
 types. Related 
 properties are 
 and 
.
     */
    static typeListString: Foundation.NSArray
    /**
     * An array of pasteboard-item representation types for URL-type uniform type identifiers (UTIs), including 
. Related 
 properties are 
 and 
.
     */
    static typeListURL: Foundation.NSArray
    /**
     * An array of pasteboard-item representation types for image-type uniform type identifiers (UTIs), including 
 and 
. Related 
 properties are 
 and 
.
     */
    static typeListImage: Foundation.NSArray
    /**
     * An array of pasteboard-item representation types for colors. Related 
 properties are 
 and 
.
     */
    static typeListColor: Foundation.NSArray
    /**
     * An array of pasteboard-item representation types with automatically-determined uniform type identifiers (UTIs).
     */
    static typeAutomatic: Swift.String
    /**
     * Determines whether pasteboard items match the specified patterns, without notifying the user.
     * @paramLabel for
     * @paramLabel completionHandler
     */
    detectPatterns(_for: Swift.Set<UIKit.UIPasteboard.DetectionPattern>, completionHandler: (param0: (Swift.Result<Swift.Set, Error>))=> void): void;
    /**
     * Determines whether pasteboard items match the specified patterns, without notifying the user.
     * @paramLabel for
     * @paramLabel completionHandler
     */
    detectPatterns(_for: Swift.Set<Swift.PartialKeyPath>, completionHandler: (param0: (Swift.Result<Swift.Set, Error>))=> void): void;
    /**
     * @paramLabel for
     */
    detectedPatterns(_for: Swift.Set<Swift.PartialKeyPath>): Swift.Set<Swift.PartialKeyPath>;
    /**
     * Determines whether pasteboard items match the specified patterns, without notifying the user.
     * @paramLabel for
     * @paramLabel inItemSet
     * @paramLabel completionHandler
     */
    detectPatterns(_for: Swift.Set<UIKit.UIPasteboard.DetectionPattern>, inItemSet: Foundation.IndexSet, completionHandler: (param0: (Swift.Result<Error>))=> void): void;
    /**
     * Determines whether pasteboard items match the specified patterns, without notifying the user.
     * @paramLabel for
     * @paramLabel inItemSet
     * @paramLabel completionHandler
     */
    detectPatterns(_for: Swift.Set<Swift.PartialKeyPath>, inItemSet: Foundation.IndexSet, completionHandler: (param0: (Swift.Result<Error>))=> void): void;
    /**
     * @paramLabel for
     * @paramLabel inItemSet
     */
    detectedPatterns(_for: Swift.Set<Swift.PartialKeyPath>, inItemSet: Foundation.IndexSet): Swift.Set<Swift.PartialKeyPath>[];
    /**
     * Determines whether pasteboard items match the specified patterns, reading the contents if it finds a match.  
     * @paramLabel for
     * @paramLabel completionHandler
     */
    detectValues(_for: Swift.Set<UIKit.UIPasteboard.DetectionPattern>, completionHandler: (param0: (Swift.Result<, Error>))=> void): void;
    /**
     * Determines whether pasteboard items match the specified patterns, reading the contents if it finds a match.  
     * @paramLabel for
     * @paramLabel completionHandler
     */
    detectValues(_for: Swift.Set<Swift.PartialKeyPath>, completionHandler: (param0: (Swift.Result<UIKit.UIPasteboard.DetectedValues, Error>))=> void): void;
    /**
     * @paramLabel for
     */
    detectedValues(_for: Swift.Set<Swift.PartialKeyPath>): UIKit.UIPasteboard.DetectedValues;
    /**
     * Determines whether pasteboard items match the specified patterns, reading the contents if it finds a match.  
     * @paramLabel for
     * @paramLabel inItemSet
     * @paramLabel completionHandler
     */
    detectValues(_for: Swift.Set<UIKit.UIPasteboard.DetectionPattern>, inItemSet: Foundation.IndexSet, completionHandler: (param0: (Swift.Result<Error>))=> void): void;
    /**
     * Determines whether pasteboard items match the specified patterns, reading the contents if it finds a match.  
     * @paramLabel for
     * @paramLabel inItemSet
     * @paramLabel completionHandler
     */
    detectValues(_for: Swift.Set<Swift.PartialKeyPath>, inItemSet: Foundation.IndexSet, completionHandler: (param0: (Swift.Result<Error>))=> void): void;
    /**
     * @paramLabel for
     * @paramLabel inItemSet
     */
    detectedValues(_for: Swift.Set<Swift.PartialKeyPath>, inItemSet: Foundation.IndexSet): UIKit.UIPasteboard.DetectedValues[];
    /**
     * Sets and configures an array of item providers for the pasteboard, based on a specified array of objects.
     * @paramLabel _
     */
    setObjects<T, T._ObjectiveCType>(param1: T[]): void;
    /**
     * Sets and configures an array of item providers for the pasteboard, based on a specified array of objects.
     * @paramLabel _
     * @paramLabel localOnly
     * @paramLabel expirationDate
     */
    setObjects<T, T._ObjectiveCType>(param1: T[], localOnly: Swift.Bool, expirationDate: Foundation.Date): void;
}