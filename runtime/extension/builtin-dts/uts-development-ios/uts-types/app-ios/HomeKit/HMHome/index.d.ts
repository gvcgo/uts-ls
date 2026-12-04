import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as HomeKit from 'HomeKit';

/**
 * The primary unit of living space, typically composed of rooms organized into zones.
 */
export class HMHome extends ObjectiveC.NSObject{
    /**
     * A delegate that receives updates on the state of the home.
     */
    delegate: HomeKit.HMHomeDelegate
    /**
     * The name the user gives to the home.
     */
    name: Swift.String
    /**
     * A Boolean value that indicates whether this is the primary home for its home manager.
     */
    isPrimary: Swift.Bool
    /**
     * The state of the home hub.
     */
    homeHubState: HomeKit.HMHomeHubState
    /**
     * A unique identifier for the home.
     */
    uniqueIdentifier: Foundation.UUID
    /**
     * Updates the name of the home.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    updateName(param1: Swift.String, completionHandler: (param0: (Error))=> void): void;
    /**
     * Updates the name of the home.
     * @paramLabel _
     */
    updateName(param1: Swift.String): void;
    /**
     * The collection of accessories that are part of the home.
     */
    accessories: HomeKit.HMAccessory[]
    /**
     * Adds a new accessory to the home.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    addAccessory(param1: HomeKit.HMAccessory, completionHandler: (param0: (Error))=> void): void;
    /**
     * Adds a new accessory to the home.
     * @paramLabel _
     */
    addAccessory(param1: HomeKit.HMAccessory): void;
    /**
     * Removes an accessory from the home.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    removeAccessory(param1: HomeKit.HMAccessory, completionHandler: (param0: (Error))=> void): void;
    /**
     * Removes an accessory from the home.
     * @paramLabel _
     */
    removeAccessory(param1: HomeKit.HMAccessory): void;
    /**
     * Assigns an accessory to a different room.
     * @paramLabel _
     * @paramLabel to
     * @paramLabel completionHandler
     */
    assignAccessory(param1: HomeKit.HMAccessory, to: HomeKit.HMRoom, completionHandler: (param0: (Error))=> void): void;
    /**
     * Assigns an accessory to a different room.
     * @paramLabel _
     * @paramLabel to
     */
    assignAccessory(param1: HomeKit.HMAccessory, to: HomeKit.HMRoom): void;
    /**
     * Returns an array of all services provided by accessories in the home that match the specified types.
     * @paramLabel _
     */
    servicesWithTypes(param1: Swift.String[]): HomeKit.HMService[];
    /**
     * Unblocks a blocked accessory.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    unblockAccessory(param1: HomeKit.HMAccessory, completionHandler: (param0: (Error))=> void): void;
    /**
     * Unblocks a blocked accessory.
     * @paramLabel _
     */
    unblockAccessory(param1: HomeKit.HMAccessory): void;
    /**
     * Finds and adds nearby accessories to the home using a HomeKit code provided by your app.
     * @paramLabel completionHandler
     */
    addAndSetupAccessories(completionHandler: (param0: (Error))=> void): void;
    /**
     * Finds and adds nearby accessories to the home using a HomeKit code provided by your app.
     */
    addAndSetUpAccessories(): void;
    /**
     * Finds and adds nearby accessories to the home using a HomeKit code provided by your app.
     * @paramLabel with
     * @paramLabel completionHandler
     */
    addAndSetupAccessories(_with: HomeKit.HMAccessorySetupPayload, completionHandler: (param0: [HomeKit.HMAccessory[], Error])=> void): void;
    /**
     * Finds and adds nearby accessories to the home using a HomeKit code provided by your app.
     * @paramLabel payload
     */
    addAndSetUpAccessories(payload: HomeKit.HMAccessorySetupPayload): HomeKit.HMAccessory[];
    /**
     * A Boolean that indicates whether a home supports all of the requirements for adding a network router.
     */
    supportsAddingNetworkRouter: Swift.Bool
    /**
     * The current HomeKit user.
     */
    currentUser: HomeKit.HMUser
    /**
     * All users associated with the home.
     */
    users: HomeKit.HMUser[]
    /**
     * Presents a view controller to manage users of the home.
     * @paramLabel completionHandler
     */
    manageUsers(completionHandler: (param0: (Error))=> void): void;
    /**
     * Presents a view controller to manage users of the home.
     */
    manageUsers(): void;
    /**
     * Adds a user to the home.
     * @paramLabel completionHandler
     */
    addUser(completionHandler: (param0: [HomeKit.HMUser, Error])=> void): void;
    /**
     * Removes a user from the home.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    removeUser(param1: HomeKit.HMUser, completionHandler: (param0: (Error))=> void): void;
    /**
     * Retrieves the access level of a user associated with the home.
     * @paramLabel for
     */
    homeAccessControl(_for: HomeKit.HMUser): HomeKit.HMHomeAccessControl;
    /**
     * An array of the rooms created and managed by the user.
     */
    rooms: HomeKit.HMRoom[]
    /**
     * Creates a new room with the specified name.
     * @paramLabel withName
     * @paramLabel completionHandler
     */
    addRoom(withName: Swift.String, completionHandler: (param0: [HomeKit.HMRoom, Error])=> void): void;
    /**
     * Creates a new room with the specified name.
     * @paramLabel named
     */
    addRoom(named: Swift.String): HomeKit.HMRoom;
    /**
     * Removes a room from the home.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    removeRoom(param1: HomeKit.HMRoom, completionHandler: (param0: (Error))=> void): void;
    /**
     * Removes a room from the home.
     * @paramLabel _
     */
    removeRoom(param1: HomeKit.HMRoom): void;
    /**
     * A room that represents all parts of the home that don’t have a more specific room to represent them.
     */
    roomForEntireHome(): HomeKit.HMRoom;
    /**
     * An array of all the zones in the home.
     */
    zones: HomeKit.HMZone[]
    /**
     * Adds a new zone to the home.
     * @paramLabel withName
     * @paramLabel completionHandler
     */
    addZone(withName: Swift.String, completionHandler: (param0: [HomeKit.HMZone, Error])=> void): void;
    /**
     * Adds a new zone to the home.
     * @paramLabel named
     */
    addZone(named: Swift.String): HomeKit.HMZone;
    /**
     * Removes a zone from the home.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    removeZone(param1: HomeKit.HMZone, completionHandler: (param0: (Error))=> void): void;
    /**
     * Removes a zone from the home.
     * @paramLabel _
     */
    removeZone(param1: HomeKit.HMZone): void;
    /**
     * An array of all service groups in the home.
     */
    serviceGroups: HomeKit.HMServiceGroup[]
    /**
     * Adds a service group to the home.
     * @paramLabel withName
     * @paramLabel completionHandler
     */
    addServiceGroup(withName: Swift.String, completionHandler: (param0: [HomeKit.HMServiceGroup, Error])=> void): void;
    /**
     * Adds a service group to the home.
     * @paramLabel named
     */
    addServiceGroup(named: Swift.String): HomeKit.HMServiceGroup;
    /**
     * Removes a service group from the home.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    removeServiceGroup(param1: HomeKit.HMServiceGroup, completionHandler: (param0: (Error))=> void): void;
    /**
     * Removes a service group from the home.
     * @paramLabel _
     */
    removeServiceGroup(param1: HomeKit.HMServiceGroup): void;
    /**
     * An array of the action sets in the home.
     */
    actionSets: HomeKit.HMActionSet[]
    /**
     * Adds a new action set to the home.
     * @paramLabel withName
     * @paramLabel completionHandler
     */
    addActionSet(withName: Swift.String, completionHandler: (param0: [HomeKit.HMActionSet, Error])=> void): void;
    /**
     * Adds a new action set to the home.
     * @paramLabel named
     */
    addActionSet(named: Swift.String): HomeKit.HMActionSet;
    /**
     * Removes an action set from the home.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    removeActionSet(param1: HomeKit.HMActionSet, completionHandler: (param0: (Error))=> void): void;
    /**
     * Removes an action set from the home.
     * @paramLabel _
     */
    removeActionSet(param1: HomeKit.HMActionSet): void;
    /**
     * Executes all the actions in a specified action set.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    executeActionSet(param1: HomeKit.HMActionSet, completionHandler: (param0: (Error))=> void): void;
    /**
     * Executes all the actions in a specified action set.
     * @paramLabel _
     */
    executeActionSet(param1: HomeKit.HMActionSet): void;
    /**
     * Retrieves the builtin action set for the specified type.
     * @paramLabel ofType
     */
    builtinActionSet(ofType: Swift.String): HomeKit.HMActionSet;
    /**
     * An array of triggers defined in the home.
     */
    triggers: HomeKit.HMTrigger[]
    /**
     * Adds a trigger to the home.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    addTrigger(param1: HomeKit.HMTrigger, completionHandler: (param0: (Error))=> void): void;
    /**
     * Adds a trigger to the home.
     * @paramLabel _
     */
    addTrigger(param1: HomeKit.HMTrigger): void;
    /**
     * Removes a trigger from the home.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    removeTrigger(param1: HomeKit.HMTrigger, completionHandler: (param0: (Error))=> void): void;
    /**
     * Removes a trigger from the home.
     * @paramLabel _
     */
    removeTrigger(param1: HomeKit.HMTrigger): void;
    matterControllerID: Swift.String
    matterControllerXPCConnectBlock: (param0: void)=> Foundation.NSXPCConnection
}