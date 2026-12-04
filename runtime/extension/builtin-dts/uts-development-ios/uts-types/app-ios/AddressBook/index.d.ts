export * from "./ABPersonImageFormat"
export * from "./ABAuthorizationStatus"

import * as CoreFoundation from 'CoreFoundation';
import * as AddressBook from 'AddressBook';
import * as Swift from 'Swift';

/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function ABAddressBookAddRecord(param1: AddressBook.ABAddressBook, param2: AddressBook.ABRecord, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 */
export function ABAddressBookCopyArrayOfAllGroups(param1: AddressBook.ABAddressBook): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function ABAddressBookCopyArrayOfAllGroupsInSource(param1: AddressBook.ABAddressBook, param2: AddressBook.ABRecord): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 */
export function ABAddressBookCopyArrayOfAllPeople(param1: AddressBook.ABAddressBook): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function ABAddressBookCopyArrayOfAllPeopleInSource(param1: AddressBook.ABAddressBook, param2: AddressBook.ABRecord): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function ABAddressBookCopyArrayOfAllPeopleInSourceWithSortOrdering(param1: AddressBook.ABAddressBook, param2: AddressBook.ABRecord, param3: Swift.UInt32): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 */
export function ABAddressBookCopyArrayOfAllSources(param1: AddressBook.ABAddressBook): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 */
export function ABAddressBookCopyDefaultSource(param1: AddressBook.ABAddressBook): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 */
export function ABAddressBookCopyLocalizedLabel(param1: CoreFoundation.CFString): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function ABAddressBookCopyPeopleWithName(param1: AddressBook.ABAddressBook, param2: CoreFoundation.CFString): Swift.Unmanaged<Swift.Unmanaged>;
export function ABAddressBookCreate(): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function ABAddressBookCreateWithOptions(param1: CoreFoundation.CFDictionary, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Unmanaged<Swift.Unmanaged>;
export var ABAddressBookErrorDomain: CoreFoundation.CFString
export function ABAddressBookGetAuthorizationStatus(): AddressBook.ABAuthorizationStatus;
/**
 * @paramLabel _
 */
export function ABAddressBookGetGroupCount(param1: AddressBook.ABAddressBook): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function ABAddressBookGetGroupWithRecordID(param1: AddressBook.ABAddressBook, param2: Swift.Int32): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 */
export function ABAddressBookGetPersonCount(param1: AddressBook.ABAddressBook): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function ABAddressBookGetPersonWithRecordID(param1: AddressBook.ABAddressBook, param2: Swift.Int32): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function ABAddressBookGetSourceWithRecordID(param1: AddressBook.ABAddressBook, param2: Swift.Int32): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 */
export function ABAddressBookHasUnsavedChanges(param1: AddressBook.ABAddressBook): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function ABAddressBookRegisterExternalChangeCallback(param1: AddressBook.ABAddressBook, param2: AddressBook.ABExternalChangeCallback, param3: Swift.UnsafeMutableRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function ABAddressBookRemoveRecord(param1: AddressBook.ABAddressBook, param2: AddressBook.ABRecord, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function ABAddressBookRequestAccessWithCompletion(param1: AddressBook.ABAddressBook, param2: AddressBook.ABAddressBookRequestAccessCompletionHandler): void;
/**
 * @paramLabel _
 */
export function ABAddressBookRevert(param1: AddressBook.ABAddressBook): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function ABAddressBookSave(param1: AddressBook.ABAddressBook, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function ABAddressBookUnregisterExternalChangeCallback(param1: AddressBook.ABAddressBook, param2: AddressBook.ABExternalChangeCallback, param3: Swift.UnsafeMutableRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function ABGroupAddMember(param1: AddressBook.ABRecord, param2: AddressBook.ABRecord, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 */
export function ABGroupCopyArrayOfAllMembers(param1: AddressBook.ABRecord): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function ABGroupCopyArrayOfAllMembersWithSortOrdering(param1: AddressBook.ABRecord, param2: Swift.UInt32): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 */
export function ABGroupCopySource(param1: AddressBook.ABRecord): Swift.Unmanaged<Swift.Unmanaged>;
export function ABGroupCreate(): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 */
export function ABGroupCreateInSource(param1: AddressBook.ABRecord): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function ABGroupRemoveMember(param1: AddressBook.ABRecord, param2: AddressBook.ABRecord, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function ABMultiValueAddValueAndLabel(param1: AddressBook.ABMutableMultiValue, param2: CoreFoundation.CFTypeRef, param3: CoreFoundation.CFString, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 */
export function ABMultiValueCopyArrayOfAllValues(param1: AddressBook.ABMultiValue): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function ABMultiValueCopyLabelAtIndex(param1: AddressBook.ABMultiValue, param2: Swift.Int): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function ABMultiValueCopyValueAtIndex(param1: AddressBook.ABMultiValue, param2: Swift.Int): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 */
export function ABMultiValueCreateMutable(param1: Swift.UInt32): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 */
export function ABMultiValueCreateMutableCopy(param1: AddressBook.ABMultiValue): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 */
export function ABMultiValueGetCount(param1: AddressBook.ABMultiValue): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function ABMultiValueGetFirstIndexOfValue(param1: AddressBook.ABMultiValue, param2: CoreFoundation.CFTypeRef): Swift.Int;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function ABMultiValueGetIdentifierAtIndex(param1: AddressBook.ABMultiValue, param2: Swift.Int): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function ABMultiValueGetIndexForIdentifier(param1: AddressBook.ABMultiValue, param2: Swift.Int32): Swift.Int;
/**
 * @paramLabel _
 */
export function ABMultiValueGetPropertyType(param1: AddressBook.ABMultiValue): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function ABMultiValueInsertValueAndLabelAtIndex(param1: AddressBook.ABMutableMultiValue, param2: CoreFoundation.CFTypeRef, param3: CoreFoundation.CFString, param4: Swift.Int, param5: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function ABMultiValueRemoveValueAndLabelAtIndex(param1: AddressBook.ABMutableMultiValue, param2: Swift.Int): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function ABMultiValueReplaceLabelAtIndex(param1: AddressBook.ABMutableMultiValue, param2: CoreFoundation.CFString, param3: Swift.Int): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function ABMultiValueReplaceValueAtIndex(param1: AddressBook.ABMutableMultiValue, param2: CoreFoundation.CFTypeRef, param3: Swift.Int): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function ABPersonComparePeopleByName(param1: AddressBook.ABRecord, param2: AddressBook.ABRecord, param3: Swift.UInt32): CoreFoundation.CFComparisonResult;
/**
 * @paramLabel _
 */
export function ABPersonCopyArrayOfAllLinkedPeople(param1: AddressBook.ABRecord): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 */
export function ABPersonCopyCompositeNameDelimiterForRecord(param1: AddressBook.ABRecord): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 */
export function ABPersonCopyImageData(param1: AddressBook.ABRecord): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function ABPersonCopyImageDataWithFormat(param1: AddressBook.ABRecord, param2: AddressBook.ABPersonImageFormat): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 */
export function ABPersonCopyLocalizedPropertyName(param1: Swift.Int32): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 */
export function ABPersonCopySource(param1: AddressBook.ABRecord): Swift.Unmanaged<Swift.Unmanaged>;
export function ABPersonCreate(): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 */
export function ABPersonCreateInSource(param1: AddressBook.ABRecord): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function ABPersonCreatePeopleInSourceWithVCardRepresentation(param1: AddressBook.ABRecord, param2: CoreFoundation.CFData): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 */
export function ABPersonCreateVCardRepresentationWithPeople(param1: CoreFoundation.CFArray): Swift.Unmanaged<Swift.Unmanaged>;
export function ABPersonGetCompositeNameFormat(): Swift.UInt32;
/**
 * @paramLabel _
 */
export function ABPersonGetCompositeNameFormatForRecord(param1: AddressBook.ABRecord): Swift.UInt32;
export function ABPersonGetSortOrdering(): Swift.UInt32;
/**
 * @paramLabel _
 */
export function ABPersonGetTypeOfProperty(param1: Swift.Int32): Swift.UInt32;
/**
 * @paramLabel _
 */
export function ABPersonHasImageData(param1: AddressBook.ABRecord): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function ABPersonRemoveImageData(param1: AddressBook.ABRecord, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function ABPersonSetImageData(param1: AddressBook.ABRecord, param2: CoreFoundation.CFData, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 */
export function ABRecordCopyCompositeName(param1: AddressBook.ABRecord): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function ABRecordCopyValue(param1: AddressBook.ABRecord, param2: Swift.Int32): Swift.Unmanaged<Swift.Unmanaged>;
/**
 * @paramLabel _
 */
export function ABRecordGetRecordID(param1: AddressBook.ABRecord): Swift.Int32;
/**
 * @paramLabel _
 */
export function ABRecordGetRecordType(param1: AddressBook.ABRecord): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function ABRecordRemoveValue(param1: AddressBook.ABRecord, param2: Swift.Int32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function ABRecordSetValue(param1: AddressBook.ABRecord, param2: Swift.Int32, param3: CoreFoundation.CFTypeRef, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.Bool;
export var kABDateTimePropertyType: Swift.Int
export var kABDictionaryPropertyType: Swift.Int
export var kABGroupNameProperty: Swift.Int32
export var kABGroupType: Swift.Int
export var kABHomeLabel: CoreFoundation.CFString
export var kABIntegerPropertyType: Swift.Int
export var kABInvalidPropertyType: Swift.Int
export var kABMultiDateTimePropertyType: Swift.Int
export var kABMultiDictionaryPropertyType: Swift.Int
export var kABMultiIntegerPropertyType: Swift.Int
export var kABMultiRealPropertyType: Swift.Int
export var kABMultiStringPropertyType: Swift.Int
export var kABOperationNotPermittedByStoreError: Swift.Int
export var kABOperationNotPermittedByUserError: Swift.Int
export var kABOtherLabel: CoreFoundation.CFString
export var kABPersonAddressCityKey: CoreFoundation.CFString
export var kABPersonAddressCountryCodeKey: CoreFoundation.CFString
export var kABPersonAddressCountryKey: CoreFoundation.CFString
export var kABPersonAddressProperty: Swift.Int32
export var kABPersonAddressStateKey: CoreFoundation.CFString
export var kABPersonAddressStreetKey: CoreFoundation.CFString
export var kABPersonAddressZIPKey: CoreFoundation.CFString
export var kABPersonAlternateBirthdayCalendarIdentifierKey: CoreFoundation.CFString
export var kABPersonAlternateBirthdayDayKey: CoreFoundation.CFString
export var kABPersonAlternateBirthdayEraKey: CoreFoundation.CFString
export var kABPersonAlternateBirthdayIsLeapMonthKey: CoreFoundation.CFString
export var kABPersonAlternateBirthdayMonthKey: CoreFoundation.CFString
export var kABPersonAlternateBirthdayProperty: Swift.Int32
export var kABPersonAlternateBirthdayYearKey: CoreFoundation.CFString
export var kABPersonAnniversaryLabel: CoreFoundation.CFString
export var kABPersonAssistantLabel: CoreFoundation.CFString
export var kABPersonBirthdayProperty: Swift.Int32
export var kABPersonBrotherLabel: CoreFoundation.CFString
export var kABPersonChildLabel: CoreFoundation.CFString
export var kABPersonCompositeNameFormatFirstNameFirst: Swift.Int
export var kABPersonCompositeNameFormatLastNameFirst: Swift.Int
export var kABPersonCreationDateProperty: Swift.Int32
export var kABPersonDateProperty: Swift.Int32
export var kABPersonDepartmentProperty: Swift.Int32
export var kABPersonEmailProperty: Swift.Int32
export var kABPersonFatherLabel: CoreFoundation.CFString
export var kABPersonFirstNamePhoneticProperty: Swift.Int32
export var kABPersonFirstNameProperty: Swift.Int32
export var kABPersonFriendLabel: CoreFoundation.CFString
export var kABPersonHomePageLabel: CoreFoundation.CFString
export var kABPersonImageFormatOriginalSize: AddressBook.ABPersonImageFormat
export var kABPersonImageFormatThumbnail: AddressBook.ABPersonImageFormat
export var kABPersonInstantMessageProperty: Swift.Int32
export var kABPersonInstantMessageServiceAIM: CoreFoundation.CFString
export var kABPersonInstantMessageServiceFacebook: CoreFoundation.CFString
export var kABPersonInstantMessageServiceGaduGadu: CoreFoundation.CFString
export var kABPersonInstantMessageServiceGoogleTalk: CoreFoundation.CFString
export var kABPersonInstantMessageServiceICQ: CoreFoundation.CFString
export var kABPersonInstantMessageServiceJabber: CoreFoundation.CFString
export var kABPersonInstantMessageServiceKey: CoreFoundation.CFString
export var kABPersonInstantMessageServiceMSN: CoreFoundation.CFString
export var kABPersonInstantMessageServiceQQ: CoreFoundation.CFString
export var kABPersonInstantMessageServiceSkype: CoreFoundation.CFString
export var kABPersonInstantMessageServiceYahoo: CoreFoundation.CFString
export var kABPersonInstantMessageUsernameKey: CoreFoundation.CFString
export var kABPersonJobTitleProperty: Swift.Int32
export var kABPersonKindOrganization: CoreFoundation.CFNumber
export var kABPersonKindPerson: CoreFoundation.CFNumber
export var kABPersonKindProperty: Swift.Int32
export var kABPersonLastNamePhoneticProperty: Swift.Int32
export var kABPersonLastNameProperty: Swift.Int32
export var kABPersonManagerLabel: CoreFoundation.CFString
export var kABPersonMiddleNamePhoneticProperty: Swift.Int32
export var kABPersonMiddleNameProperty: Swift.Int32
export var kABPersonModificationDateProperty: Swift.Int32
export var kABPersonMotherLabel: CoreFoundation.CFString
export var kABPersonNicknameProperty: Swift.Int32
export var kABPersonNoteProperty: Swift.Int32
export var kABPersonOrganizationProperty: Swift.Int32
export var kABPersonParentLabel: CoreFoundation.CFString
export var kABPersonPartnerLabel: CoreFoundation.CFString
export var kABPersonPhoneHomeFAXLabel: CoreFoundation.CFString
export var kABPersonPhoneIPhoneLabel: CoreFoundation.CFString
export var kABPersonPhoneMainLabel: CoreFoundation.CFString
export var kABPersonPhoneMobileLabel: CoreFoundation.CFString
export var kABPersonPhoneOtherFAXLabel: CoreFoundation.CFString
export var kABPersonPhonePagerLabel: CoreFoundation.CFString
export var kABPersonPhoneProperty: Swift.Int32
export var kABPersonPhoneWorkFAXLabel: CoreFoundation.CFString
export var kABPersonPrefixProperty: Swift.Int32
export var kABPersonRelatedNamesProperty: Swift.Int32
export var kABPersonSisterLabel: CoreFoundation.CFString
export var kABPersonSocialProfileProperty: Swift.Int32
export var kABPersonSocialProfileServiceFacebook: CoreFoundation.CFString
export var kABPersonSocialProfileServiceFlickr: CoreFoundation.CFString
export var kABPersonSocialProfileServiceGameCenter: CoreFoundation.CFString
export var kABPersonSocialProfileServiceKey: CoreFoundation.CFString
export var kABPersonSocialProfileServiceLinkedIn: CoreFoundation.CFString
export var kABPersonSocialProfileServiceMyspace: CoreFoundation.CFString
export var kABPersonSocialProfileServiceSinaWeibo: CoreFoundation.CFString
export var kABPersonSocialProfileServiceTwitter: CoreFoundation.CFString
export var kABPersonSocialProfileURLKey: CoreFoundation.CFString
export var kABPersonSocialProfileUserIdentifierKey: CoreFoundation.CFString
export var kABPersonSocialProfileUsernameKey: CoreFoundation.CFString
export var kABPersonSortByFirstName: Swift.Int
export var kABPersonSortByLastName: Swift.Int
export var kABPersonSpouseLabel: CoreFoundation.CFString
export var kABPersonSuffixProperty: Swift.Int32
export var kABPersonType: Swift.Int
export var kABPersonURLProperty: Swift.Int32
export var kABRealPropertyType: Swift.Int
export var kABSourceNameProperty: Swift.Int32
export var kABSourceType: Swift.Int
export var kABSourceTypeCardDAV: Swift.Int
export var kABSourceTypeCardDAVSearch: Swift.Int
export var kABSourceTypeExchange: Swift.Int
export var kABSourceTypeExchangeGAL: Swift.Int
export var kABSourceTypeLDAP: Swift.Int
export var kABSourceTypeLocal: Swift.Int
export var kABSourceTypeMobileMe: Swift.Int
export var kABSourceTypeProperty: Swift.Int32
export var kABStringPropertyType: Swift.Int
export var kABWorkLabel: CoreFoundation.CFString
export var kABMultiValueInvalidIdentifier: Swift.Int32
export var kABMultiValueMask: Swift.Int32
export var kABPropertyInvalidID: Swift.Int32
export var kABRecordInvalidID: Swift.Int32
export var kABSourceTypeSearchableMask: Swift.Int32