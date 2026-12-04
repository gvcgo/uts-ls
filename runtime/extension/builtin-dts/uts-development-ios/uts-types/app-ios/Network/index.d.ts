export * from "./NWParameters"
export * from "./NWListener"
export * from "./NWConnectionGroup"
export * from "./NWMultiplexGroup"
export * from "./NWMulticastGroup"
export * from "./NWGroupDescriptor"
export * from "./NWBrowser"
export * from "./NWPathMonitor"
export * from "./NWPath"
export * from "./NWInterface"
export * from "./NWEndpoint"
export * from "./IPv6Address"
export * from "./IPv4Address"
export * from "./IPAddress"
export * from "./NWProtocol"
export * from "./NWProtocolMetadata"
export * from "./NWProtocolOptions"
export * from "./NWProtocolDefinition"
export * from "./NWConnection"
export * from "./NWError"
export * from "./NWProtocolQUIC"
export * from "./NWProtocolFramerImplementation"
export * from "./NWProtocolFramer"
export * from "./NWTXTRecord"
export * from "./NWProtocolWebSocket"
export * from "./NWProtocolTLS"
export * from "./NWProtocolIP"
export * from "./NWProtocolTCP"
export * from "./NWProtocolUDP"
export * from "./nw_ws_version_t"
export * from "./nw_ws_response_status_t"
export * from "./nw_ws_opcode_t"
export * from "./nw_ws_close_code_t"
export * from "./nw_txt_record_find_key_t"
export * from "./nw_service_class_t"
export * from "./nw_report_resolution_source_t"
export * from "./nw_report_resolution_protocol_t"
export * from "./nw_quic_stream_type_t"
export * from "./nw_path_unsatisfied_reason_t"
export * from "./nw_path_status_t"
export * from "./nw_parameters_expired_dns_behavior_t"
export * from "./nw_parameters_attribution_t"
export * from "./nw_multipath_version_t"
export * from "./nw_multipath_service_t"
export * from "./nw_listener_state_t"
export * from "./nw_ip_version_t"
export * from "./nw_ip_local_address_preference_t"
export * from "./nw_ip_ecn_flag_t"
export * from "./nw_interface_type_t"
export * from "./nw_interface_radio_type_t"
export * from "./nw_framer_start_result_t"
export * from "./nw_error_domain_t"
export * from "./nw_endpoint_type_t"
export * from "./nw_data_transfer_report_state_t"
export * from "./nw_connection_state_t"
export * from "./nw_connection_group_state_t"
export * from "./nw_browser_state_t"
export * from "./OS_nw_ws_response"
export * from "./OS_nw_ws_request"
export * from "./OS_nw_txt_record"
export * from "./OS_nw_resolver_config"
export * from "./OS_nw_resolution_report"
export * from "./OS_nw_protocol_stack"
export * from "./OS_nw_protocol_options"
export * from "./OS_nw_protocol_metadata"
export * from "./OS_nw_protocol_definition"
export * from "./OS_nw_privacy_context"
export * from "./OS_nw_path_monitor"
export * from "./OS_nw_path"
export * from "./OS_nw_parameters"
export * from "./OS_nw_object"
export * from "./OS_nw_listener"
export * from "./OS_nw_interface"
export * from "./OS_nw_group_descriptor"
export * from "./OS_nw_framer"
export * from "./OS_nw_ethernet_channel"
export * from "./OS_nw_establishment_report"
export * from "./OS_nw_error"
export * from "./OS_nw_endpoint"
export * from "./OS_nw_data_transfer_report"
export * from "./OS_nw_content_context"
export * from "./OS_nw_connection_group"
export * from "./OS_nw_connection"
export * from "./OS_nw_browser"
export * from "./OS_nw_browse_result"
export * from "./OS_nw_browse_descriptor"
export * from "./OS_nw_advertise_descriptor"

import * as Security from 'Security';
import * as Dispatch from 'Dispatch';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as Network from 'Network';

export var _nw_connection_send_idempotent_content: (param0: (Network.OS_nw_error))=> void
export var _nw_content_context_default_message: Network.OS_nw_content_context
export var _nw_content_context_default_stream: Network.OS_nw_content_context
export var _nw_content_context_final_send: Network.OS_nw_content_context
export var _nw_data_transfer_report_all_paths: Swift.UInt32
export var _nw_parameters_configure_protocol_default_configuration: (param0: (Network.OS_nw_protocol_options))=> void
export var _nw_parameters_configure_protocol_disable: (param0: (Network.OS_nw_protocol_options))=> void
export var _nw_privacy_context_default_context: Network.OS_nw_privacy_context
export var kNWErrorDomainDNS: CoreFoundation.CFString
export var kNWErrorDomainPOSIX: CoreFoundation.CFString
export var kNWErrorDomainTLS: CoreFoundation.CFString
/**
 * @paramLabel _
 */
export function nw_advertise_descriptor_copy_txt_record_object(param1: Network.OS_nw_advertise_descriptor): Network.OS_nw_txt_record;
/**
 * @paramLabel _
 */
export function nw_advertise_descriptor_create_application_service(param1: Swift.UnsafePointer<Swift.Int8>): Network.OS_nw_advertise_descriptor;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function nw_advertise_descriptor_create_bonjour_service(param1: Swift.UnsafePointer<Swift.Int8>, param2: Swift.UnsafePointer<Swift.Int8>, param3: Swift.UnsafePointer<Swift.Int8>): Network.OS_nw_advertise_descriptor;
/**
 * @paramLabel _
 */
export function nw_advertise_descriptor_get_application_service_name(param1: Network.OS_nw_advertise_descriptor): Swift.UnsafePointer<Swift.Int8>;
/**
 * @paramLabel _
 */
export function nw_advertise_descriptor_get_no_auto_rename(param1: Network.OS_nw_advertise_descriptor): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_advertise_descriptor_set_no_auto_rename(param1: Network.OS_nw_advertise_descriptor, param2: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function nw_advertise_descriptor_set_txt_record(param1: Network.OS_nw_advertise_descriptor, param2: Swift.UnsafeRawPointer, param3: Swift.Int): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_advertise_descriptor_set_txt_record_object(param1: Network.OS_nw_advertise_descriptor, param2: Network.OS_nw_txt_record): void;
/**
 * @paramLabel _
 */
export function nw_browse_descriptor_create_application_service(param1: Swift.UnsafePointer<Swift.Int8>): Network.OS_nw_browse_descriptor;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_browse_descriptor_create_bonjour_service(param1: Swift.UnsafePointer<Swift.Int8>, param2: Swift.UnsafePointer<Swift.Int8>): Network.OS_nw_browse_descriptor;
/**
 * @paramLabel _
 */
export function nw_browse_descriptor_get_application_service_name(param1: Network.OS_nw_browse_descriptor): Swift.UnsafePointer<Swift.Int8>;
/**
 * @paramLabel _
 */
export function nw_browse_descriptor_get_bonjour_service_domain(param1: Network.OS_nw_browse_descriptor): Swift.UnsafePointer<Swift.Int8>;
/**
 * @paramLabel _
 */
export function nw_browse_descriptor_get_bonjour_service_type(param1: Network.OS_nw_browse_descriptor): Swift.UnsafePointer<Swift.Int8>;
/**
 * @paramLabel _
 */
export function nw_browse_descriptor_get_include_txt_record(param1: Network.OS_nw_browse_descriptor): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_browse_descriptor_set_include_txt_record(param1: Network.OS_nw_browse_descriptor, param2: Swift.Bool): void;
export var nw_browse_result_change_identical: Swift.Int
export var nw_browse_result_change_interface_added: Swift.Int
export var nw_browse_result_change_interface_removed: Swift.Int
export var nw_browse_result_change_invalid: Swift.Int
export var nw_browse_result_change_result_added: Swift.Int
export var nw_browse_result_change_result_removed: Swift.Int
export var nw_browse_result_change_txt_record_changed: Swift.Int
/**
 * @paramLabel _
 */
export function nw_browse_result_copy_endpoint(param1: Network.OS_nw_browse_result): Network.OS_nw_endpoint;
/**
 * @paramLabel _
 */
export function nw_browse_result_copy_txt_record_object(param1: Network.OS_nw_browse_result): Network.OS_nw_txt_record;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_browse_result_enumerate_interfaces(param1: Network.OS_nw_browse_result, param2: (param0: (Network.OS_nw_interface))=> Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_browse_result_get_changes(param1: Network.OS_nw_browse_result, param2: Network.OS_nw_browse_result): Swift.UInt64;
/**
 * @paramLabel _
 */
export function nw_browse_result_get_interfaces_count(param1: Network.OS_nw_browse_result): Swift.Int;
/**
 * @paramLabel _
 */
export function nw_browser_cancel(param1: Network.OS_nw_browser): void;
/**
 * @paramLabel _
 */
export function nw_browser_copy_browse_descriptor(param1: Network.OS_nw_browser): Network.OS_nw_browse_descriptor;
/**
 * @paramLabel _
 */
export function nw_browser_copy_parameters(param1: Network.OS_nw_browser): Network.OS_nw_parameters;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_browser_create(param1: Network.OS_nw_browse_descriptor, param2: Network.OS_nw_parameters): Network.OS_nw_browser;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_browser_set_browse_results_changed_handler(param1: Network.OS_nw_browser, param2: (param0: [Network.OS_nw_browse_result, Network.OS_nw_browse_result, Swift.Bool])=> void): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_browser_set_queue(param1: Network.OS_nw_browser, param2: Dispatch.DispatchQueue): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_browser_set_state_changed_handler(param1: Network.OS_nw_browser, param2: (param0: [Network.nw_browser_state_t, Network.OS_nw_error])=> void): void;
/**
 * @paramLabel _
 */
export function nw_browser_start(param1: Network.OS_nw_browser): void;
export var nw_browser_state_cancelled: Network.nw_browser_state_t
export var nw_browser_state_failed: Network.nw_browser_state_t
export var nw_browser_state_invalid: Network.nw_browser_state_t
export var nw_browser_state_ready: Network.nw_browser_state_t
export var nw_browser_state_waiting: Network.nw_browser_state_t
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function nw_connection_access_establishment_report(param1: Network.OS_nw_connection, param2: Dispatch.DispatchQueue, param3: (param0: (Network.OS_nw_establishment_report))=> void): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_connection_batch(param1: Network.OS_nw_connection, param2: (param0: void)=> void): void;
/**
 * @paramLabel _
 */
export function nw_connection_cancel(param1: Network.OS_nw_connection): void;
/**
 * @paramLabel _
 */
export function nw_connection_cancel_current_endpoint(param1: Network.OS_nw_connection): void;
/**
 * @paramLabel _
 */
export function nw_connection_copy_current_path(param1: Network.OS_nw_connection): Network.OS_nw_path;
/**
 * @paramLabel _
 */
export function nw_connection_copy_description(param1: Network.OS_nw_connection): Swift.UnsafeMutablePointer<Swift.Int8>;
/**
 * @paramLabel _
 */
export function nw_connection_copy_endpoint(param1: Network.OS_nw_connection): Network.OS_nw_endpoint;
/**
 * @paramLabel _
 */
export function nw_connection_copy_parameters(param1: Network.OS_nw_connection): Network.OS_nw_parameters;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_connection_copy_protocol_metadata(param1: Network.OS_nw_connection, param2: Network.OS_nw_protocol_definition): Network.OS_nw_protocol_metadata;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_connection_create(param1: Network.OS_nw_endpoint, param2: Network.OS_nw_parameters): Network.OS_nw_connection;
/**
 * @paramLabel _
 */
export function nw_connection_create_new_data_transfer_report(param1: Network.OS_nw_connection): Network.OS_nw_data_transfer_report;
/**
 * @paramLabel _
 */
export function nw_connection_force_cancel(param1: Network.OS_nw_connection): void;
/**
 * @paramLabel _
 */
export function nw_connection_get_maximum_datagram_size(param1: Network.OS_nw_connection): Swift.UInt32;
/**
 * @paramLabel _
 */
export function nw_connection_group_cancel(param1: Network.OS_nw_connection_group): void;
/**
 * @paramLabel _
 */
export function nw_connection_group_copy_descriptor(param1: Network.OS_nw_connection_group): Network.OS_nw_group_descriptor;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_connection_group_copy_local_endpoint_for_message(param1: Network.OS_nw_connection_group, param2: Network.OS_nw_content_context): Network.OS_nw_endpoint;
/**
 * @paramLabel _
 */
export function nw_connection_group_copy_parameters(param1: Network.OS_nw_connection_group): Network.OS_nw_parameters;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_connection_group_copy_path_for_message(param1: Network.OS_nw_connection_group, param2: Network.OS_nw_content_context): Network.OS_nw_path;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_connection_group_copy_protocol_metadata(param1: Network.OS_nw_connection_group, param2: Network.OS_nw_protocol_definition): Network.OS_nw_protocol_metadata;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function nw_connection_group_copy_protocol_metadata_for_message(param1: Network.OS_nw_connection_group, param2: Network.OS_nw_content_context, param3: Network.OS_nw_protocol_definition): Network.OS_nw_protocol_metadata;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_connection_group_copy_remote_endpoint_for_message(param1: Network.OS_nw_connection_group, param2: Network.OS_nw_content_context): Network.OS_nw_endpoint;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_connection_group_create(param1: Network.OS_nw_group_descriptor, param2: Network.OS_nw_parameters): Network.OS_nw_connection_group;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function nw_connection_group_extract_connection(param1: Network.OS_nw_connection_group, param2: Network.OS_nw_endpoint, param3: Network.OS_nw_protocol_options): Network.OS_nw_connection;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_connection_group_extract_connection_for_message(param1: Network.OS_nw_connection_group, param2: Network.OS_nw_content_context): Network.OS_nw_connection;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_connection_group_reinsert_extracted_connection(param1: Network.OS_nw_connection_group, param2: Network.OS_nw_connection): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function nw_connection_group_reply(param1: Network.OS_nw_connection_group, param2: Network.OS_nw_content_context, param3: Network.OS_nw_content_context, param4: Dispatch.__DispatchData): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function nw_connection_group_send_message(param1: Network.OS_nw_connection_group, param2: Dispatch.__DispatchData, param3: Network.OS_nw_endpoint, param4: Network.OS_nw_content_context, param5: (param0: (Network.OS_nw_error))=> void): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_connection_group_set_new_connection_handler(param1: Network.OS_nw_connection_group, param2: (param0: (Network.OS_nw_connection))=> void): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_connection_group_set_queue(param1: Network.OS_nw_connection_group, param2: Dispatch.DispatchQueue): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function nw_connection_group_set_receive_handler(param1: Network.OS_nw_connection_group, param2: Swift.UInt32, param3: Swift.Bool, param4: (param0: [Dispatch.__DispatchData, Network.OS_nw_content_context, Swift.Bool])=> void): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_connection_group_set_state_changed_handler(param1: Network.OS_nw_connection_group, param2: (param0: [Network.nw_connection_group_state_t, Network.OS_nw_error])=> void): void;
/**
 * @paramLabel _
 */
export function nw_connection_group_start(param1: Network.OS_nw_connection_group): void;
export var nw_connection_group_state_cancelled: Network.nw_connection_group_state_t
export var nw_connection_group_state_failed: Network.nw_connection_group_state_t
export var nw_connection_group_state_invalid: Network.nw_connection_group_state_t
export var nw_connection_group_state_ready: Network.nw_connection_group_state_t
export var nw_connection_group_state_waiting: Network.nw_connection_group_state_t
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function nw_connection_receive(param1: Network.OS_nw_connection, param2: Swift.UInt32, param3: Swift.UInt32, param4: (param0: [Dispatch.__DispatchData, Network.OS_nw_content_context, Swift.Bool, Network.OS_nw_error])=> void): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_connection_receive_message(param1: Network.OS_nw_connection, param2: (param0: [Dispatch.__DispatchData, Network.OS_nw_content_context, Swift.Bool, Network.OS_nw_error])=> void): void;
/**
 * @paramLabel _
 */
export function nw_connection_restart(param1: Network.OS_nw_connection): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function nw_connection_send(param1: Network.OS_nw_connection, param2: Dispatch.__DispatchData, param3: Network.OS_nw_content_context, param4: Swift.Bool, param5: (param0: (Network.OS_nw_error))=> void): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_connection_set_better_path_available_handler(param1: Network.OS_nw_connection, param2: (param0: (Swift.Bool))=> void): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_connection_set_path_changed_handler(param1: Network.OS_nw_connection, param2: (param0: (Network.OS_nw_path))=> void): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_connection_set_queue(param1: Network.OS_nw_connection, param2: Dispatch.DispatchQueue): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_connection_set_state_changed_handler(param1: Network.OS_nw_connection, param2: (param0: [Network.nw_connection_state_t, Network.OS_nw_error])=> void): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_connection_set_viability_changed_handler(param1: Network.OS_nw_connection, param2: (param0: (Swift.Bool))=> void): void;
/**
 * @paramLabel _
 */
export function nw_connection_start(param1: Network.OS_nw_connection): void;
export var nw_connection_state_cancelled: Network.nw_connection_state_t
export var nw_connection_state_failed: Network.nw_connection_state_t
export var nw_connection_state_invalid: Network.nw_connection_state_t
export var nw_connection_state_preparing: Network.nw_connection_state_t
export var nw_connection_state_ready: Network.nw_connection_state_t
export var nw_connection_state_waiting: Network.nw_connection_state_t
/**
 * @paramLabel _
 */
export function nw_content_context_copy_antecedent(param1: Network.OS_nw_content_context): Network.OS_nw_content_context;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_content_context_copy_protocol_metadata(param1: Network.OS_nw_content_context, param2: Network.OS_nw_protocol_definition): Network.OS_nw_protocol_metadata;
/**
 * @paramLabel _
 */
export function nw_content_context_create(param1: Swift.UnsafePointer<Swift.Int8>): Network.OS_nw_content_context;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_content_context_foreach_protocol_metadata(param1: Network.OS_nw_content_context, param2: (param0: [Network.OS_nw_protocol_definition, Network.OS_nw_protocol_metadata])=> void): void;
/**
 * @paramLabel _
 */
export function nw_content_context_get_expiration_milliseconds(param1: Network.OS_nw_content_context): Swift.UInt64;
/**
 * @paramLabel _
 */
export function nw_content_context_get_identifier(param1: Network.OS_nw_content_context): Swift.UnsafePointer<Swift.Int8>;
/**
 * @paramLabel _
 */
export function nw_content_context_get_is_final(param1: Network.OS_nw_content_context): Swift.Bool;
/**
 * @paramLabel _
 */
export function nw_content_context_get_relative_priority(param1: Network.OS_nw_content_context): Swift.Double;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_content_context_set_antecedent(param1: Network.OS_nw_content_context, param2: Network.OS_nw_content_context): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_content_context_set_expiration_milliseconds(param1: Network.OS_nw_content_context, param2: Swift.UInt64): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_content_context_set_is_final(param1: Network.OS_nw_content_context, param2: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_content_context_set_metadata_for_protocol(param1: Network.OS_nw_content_context, param2: Network.OS_nw_protocol_metadata): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_content_context_set_relative_priority(param1: Network.OS_nw_content_context, param2: Swift.Double): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function nw_data_transfer_report_collect(param1: Network.OS_nw_data_transfer_report, param2: Dispatch.DispatchQueue, param3: (param0: (Network.OS_nw_data_transfer_report))=> void): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_data_transfer_report_copy_path_interface(param1: Network.OS_nw_data_transfer_report, param2: Swift.UInt32): Network.OS_nw_interface;
/**
 * @paramLabel _
 */
export function nw_data_transfer_report_get_duration_milliseconds(param1: Network.OS_nw_data_transfer_report): Swift.UInt64;
/**
 * @paramLabel _
 */
export function nw_data_transfer_report_get_path_count(param1: Network.OS_nw_data_transfer_report): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_data_transfer_report_get_path_radio_type(param1: Network.OS_nw_data_transfer_report, param2: Swift.UInt32): Network.nw_interface_radio_type_t;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_data_transfer_report_get_received_application_byte_count(param1: Network.OS_nw_data_transfer_report, param2: Swift.UInt32): Swift.UInt64;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_data_transfer_report_get_received_ip_packet_count(param1: Network.OS_nw_data_transfer_report, param2: Swift.UInt32): Swift.UInt64;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_data_transfer_report_get_received_transport_byte_count(param1: Network.OS_nw_data_transfer_report, param2: Swift.UInt32): Swift.UInt64;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_data_transfer_report_get_received_transport_duplicate_byte_count(param1: Network.OS_nw_data_transfer_report, param2: Swift.UInt32): Swift.UInt64;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_data_transfer_report_get_received_transport_out_of_order_byte_count(param1: Network.OS_nw_data_transfer_report, param2: Swift.UInt32): Swift.UInt64;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_data_transfer_report_get_sent_application_byte_count(param1: Network.OS_nw_data_transfer_report, param2: Swift.UInt32): Swift.UInt64;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_data_transfer_report_get_sent_ip_packet_count(param1: Network.OS_nw_data_transfer_report, param2: Swift.UInt32): Swift.UInt64;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_data_transfer_report_get_sent_transport_byte_count(param1: Network.OS_nw_data_transfer_report, param2: Swift.UInt32): Swift.UInt64;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_data_transfer_report_get_sent_transport_retransmitted_byte_count(param1: Network.OS_nw_data_transfer_report, param2: Swift.UInt32): Swift.UInt64;
/**
 * @paramLabel _
 */
export function nw_data_transfer_report_get_state(param1: Network.OS_nw_data_transfer_report): Network.nw_data_transfer_report_state_t;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_data_transfer_report_get_transport_minimum_rtt_milliseconds(param1: Network.OS_nw_data_transfer_report, param2: Swift.UInt32): Swift.UInt64;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_data_transfer_report_get_transport_rtt_variance(param1: Network.OS_nw_data_transfer_report, param2: Swift.UInt32): Swift.UInt64;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_data_transfer_report_get_transport_smoothed_rtt_milliseconds(param1: Network.OS_nw_data_transfer_report, param2: Swift.UInt32): Swift.UInt64;
export var nw_data_transfer_report_state_collected: Network.nw_data_transfer_report_state_t
export var nw_data_transfer_report_state_collecting: Network.nw_data_transfer_report_state_t
/**
 * @paramLabel _
 */
export function nw_endpoint_copy_address_string(param1: Network.OS_nw_endpoint): Swift.UnsafeMutablePointer<Swift.Int8>;
/**
 * @paramLabel _
 */
export function nw_endpoint_copy_port_string(param1: Network.OS_nw_endpoint): Swift.UnsafeMutablePointer<Swift.Int8>;
/**
 * @paramLabel _
 */
export function nw_endpoint_copy_txt_record(param1: Network.OS_nw_endpoint): Network.OS_nw_txt_record;
/**
 * @paramLabel _
 */
export function nw_endpoint_create_address(param1: Swift.UnsafePointer<Darwin.sockaddr>): Network.OS_nw_endpoint;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function nw_endpoint_create_bonjour_service(param1: Swift.UnsafePointer<Swift.Int8>, param2: Swift.UnsafePointer<Swift.Int8>, param3: Swift.UnsafePointer<Swift.Int8>): Network.OS_nw_endpoint;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_endpoint_create_host(param1: Swift.UnsafePointer<Swift.Int8>, param2: Swift.UnsafePointer<Swift.Int8>): Network.OS_nw_endpoint;
/**
 * @paramLabel _
 */
export function nw_endpoint_create_url(param1: Swift.UnsafePointer<Swift.Int8>): Network.OS_nw_endpoint;
/**
 * @paramLabel _
 */
export function nw_endpoint_get_address(param1: Network.OS_nw_endpoint): Swift.UnsafePointer<Darwin.sockaddr>;
/**
 * @paramLabel _
 */
export function nw_endpoint_get_bonjour_service_domain(param1: Network.OS_nw_endpoint): Swift.UnsafePointer<Swift.Int8>;
/**
 * @paramLabel _
 */
export function nw_endpoint_get_bonjour_service_name(param1: Network.OS_nw_endpoint): Swift.UnsafePointer<Swift.Int8>;
/**
 * @paramLabel _
 */
export function nw_endpoint_get_bonjour_service_type(param1: Network.OS_nw_endpoint): Swift.UnsafePointer<Swift.Int8>;
/**
 * @paramLabel _
 */
export function nw_endpoint_get_hostname(param1: Network.OS_nw_endpoint): Swift.UnsafePointer<Swift.Int8>;
/**
 * @paramLabel _
 */
export function nw_endpoint_get_port(param1: Network.OS_nw_endpoint): Swift.UInt16;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_endpoint_get_signature(param1: Network.OS_nw_endpoint, param2: Swift.UnsafeMutablePointer<Swift.Int>): Swift.UnsafePointer<Swift.UInt8>;
/**
 * @paramLabel _
 */
export function nw_endpoint_get_type(param1: Network.OS_nw_endpoint): Network.nw_endpoint_type_t;
/**
 * @paramLabel _
 */
export function nw_endpoint_get_url(param1: Network.OS_nw_endpoint): Swift.UnsafePointer<Swift.Int8>;
export var nw_endpoint_type_address: Network.nw_endpoint_type_t
export var nw_endpoint_type_bonjour_service: Network.nw_endpoint_type_t
export var nw_endpoint_type_host: Network.nw_endpoint_type_t
export var nw_endpoint_type_invalid: Network.nw_endpoint_type_t
export var nw_endpoint_type_url: Network.nw_endpoint_type_t
/**
 * @paramLabel _
 */
export function nw_error_copy_cf_error(param1: Network.OS_nw_error): Swift.Unmanaged<CoreFoundation.CFError>;
export var nw_error_domain_dns: Network.nw_error_domain_t
export var nw_error_domain_invalid: Network.nw_error_domain_t
export var nw_error_domain_posix: Network.nw_error_domain_t
export var nw_error_domain_tls: Network.nw_error_domain_t
/**
 * @paramLabel _
 */
export function nw_error_get_error_code(param1: Network.OS_nw_error): Swift.Int32;
/**
 * @paramLabel _
 */
export function nw_error_get_error_domain(param1: Network.OS_nw_error): Network.nw_error_domain_t;
/**
 * @paramLabel _
 */
export function nw_establishment_report_copy_proxy_endpoint(param1: Network.OS_nw_establishment_report): Network.OS_nw_endpoint;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_establishment_report_enumerate_protocols(param1: Network.OS_nw_establishment_report, param2: (param0: [Network.OS_nw_protocol_definition, Swift.UInt64, Swift.UInt64])=> Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_establishment_report_enumerate_resolution_reports(param1: Network.OS_nw_establishment_report, param2: (param0: (Network.OS_nw_resolution_report))=> Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_establishment_report_enumerate_resolutions(param1: Network.OS_nw_establishment_report, param2: (param0: [Network.nw_report_resolution_source_t, Swift.UInt64, Swift.UInt32, Network.OS_nw_endpoint, Network.OS_nw_endpoint])=> Swift.Bool): void;
/**
 * @paramLabel _
 */
export function nw_establishment_report_get_attempt_started_after_milliseconds(param1: Network.OS_nw_establishment_report): Swift.UInt64;
/**
 * @paramLabel _
 */
export function nw_establishment_report_get_duration_milliseconds(param1: Network.OS_nw_establishment_report): Swift.UInt64;
/**
 * @paramLabel _
 */
export function nw_establishment_report_get_previous_attempt_count(param1: Network.OS_nw_establishment_report): Swift.UInt32;
/**
 * @paramLabel _
 */
export function nw_establishment_report_get_proxy_configured(param1: Network.OS_nw_establishment_report): Swift.Bool;
/**
 * @paramLabel _
 */
export function nw_establishment_report_get_used_proxy(param1: Network.OS_nw_establishment_report): Swift.Bool;
export var nw_ethernet_channel_state_cancelled: Network.nw_ethernet_channel_state_t
export var nw_ethernet_channel_state_failed: Network.nw_ethernet_channel_state_t
export var nw_ethernet_channel_state_invalid: Network.nw_ethernet_channel_state_t
export var nw_ethernet_channel_state_preparing: Network.nw_ethernet_channel_state_t
export var nw_ethernet_channel_state_ready: Network.nw_ethernet_channel_state_t
export var nw_ethernet_channel_state_waiting: Network.nw_ethernet_channel_state_t
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_framer_async(param1: Network.OS_nw_framer, param2: (param0: void)=> void): void;
/**
 * @paramLabel _
 */
export function nw_framer_copy_local_endpoint(param1: Network.OS_nw_framer): Network.OS_nw_endpoint;
/**
 * @paramLabel _
 */
export function nw_framer_copy_options(param1: Network.OS_nw_framer): Network.OS_nw_protocol_options;
/**
 * @paramLabel _
 */
export function nw_framer_copy_parameters(param1: Network.OS_nw_framer): Network.OS_nw_parameters;
/**
 * @paramLabel _
 */
export function nw_framer_copy_remote_endpoint(param1: Network.OS_nw_framer): Network.OS_nw_endpoint;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function nw_framer_create_definition(param1: Swift.UnsafePointer<Swift.Int8>, param2: Swift.UInt32, param3: (param0: (Network.OS_nw_framer))=> Network.nw_framer_start_result_t): Network.OS_nw_protocol_definition;
/**
 * @paramLabel _
 */
export function nw_framer_create_options(param1: Network.OS_nw_protocol_definition): Network.OS_nw_protocol_options;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function nw_framer_deliver_input(param1: Network.OS_nw_framer, param2: Swift.UnsafePointer<Swift.UInt8>, param3: Swift.Int, param4: Network.OS_nw_protocol_metadata, param5: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function nw_framer_deliver_input_no_copy(param1: Network.OS_nw_framer, param2: Swift.Int, param3: Network.OS_nw_protocol_metadata, param4: Swift.Bool): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_framer_mark_failed_with_error(param1: Network.OS_nw_framer, param2: Swift.Int32): void;
/**
 * @paramLabel _
 */
export function nw_framer_mark_ready(param1: Network.OS_nw_framer): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function nw_framer_message_access_value(param1: Network.OS_nw_protocol_metadata, param2: Swift.UnsafePointer<Swift.Int8>, param3: (param0: (Swift.UnsafeRawPointer))=> Swift.Bool): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_framer_message_copy_object_value(param1: Network.OS_nw_protocol_metadata, param2: Swift.UnsafePointer<Swift.Int8>): any;
/**
 * @paramLabel _
 */
export function nw_framer_message_create(param1: Network.OS_nw_framer): Network.OS_nw_protocol_metadata;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function nw_framer_message_set_object_value(param1: Network.OS_nw_protocol_metadata, param2: Swift.UnsafePointer<Swift.Int8>, param3: any): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function nw_framer_message_set_value(param1: Network.OS_nw_protocol_metadata, param2: Swift.UnsafePointer<Swift.Int8>, param3: Swift.UnsafeMutableRawPointer, param4: (param0: (Swift.UnsafeMutableRawPointer))=> void): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_framer_options_copy_object_value(param1: Network.OS_nw_protocol_options, param2: Swift.UnsafePointer<Swift.Int8>): any;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function nw_framer_options_set_object_value(param1: Network.OS_nw_protocol_options, param2: Swift.UnsafePointer<Swift.Int8>, param3: any): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function nw_framer_parse_input(param1: Network.OS_nw_framer, param2: Swift.Int, param3: Swift.Int, param4: Swift.UnsafeMutablePointer<Swift.UInt8>, param5: (param0: [Swift.UnsafeMutablePointer<Swift.UInt8>, Swift.Int, Swift.Bool])=> Swift.Int): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function nw_framer_parse_output(param1: Network.OS_nw_framer, param2: Swift.Int, param3: Swift.Int, param4: Swift.UnsafeMutablePointer<Swift.UInt8>, param5: (param0: [Swift.UnsafeMutablePointer<Swift.UInt8>, Swift.Int, Swift.Bool])=> Swift.Int): Swift.Bool;
/**
 * @paramLabel _
 */
export function nw_framer_pass_through_input(param1: Network.OS_nw_framer): void;
/**
 * @paramLabel _
 */
export function nw_framer_pass_through_output(param1: Network.OS_nw_framer): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_framer_prepend_application_protocol(param1: Network.OS_nw_framer, param2: Network.OS_nw_protocol_options): Swift.Bool;
/**
 * @paramLabel _
 */
export function nw_framer_protocol_create_message(param1: Network.OS_nw_protocol_definition): Network.OS_nw_protocol_metadata;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_framer_schedule_wakeup(param1: Network.OS_nw_framer, param2: Swift.UInt64): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_framer_set_cleanup_handler(param1: Network.OS_nw_framer, param2: (param0: (Network.OS_nw_framer))=> void): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_framer_set_input_handler(param1: Network.OS_nw_framer, param2: (param0: (Network.OS_nw_framer))=> Swift.Int): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_framer_set_output_handler(param1: Network.OS_nw_framer, param2: (param0: [Network.OS_nw_framer, Network.OS_nw_protocol_metadata, Swift.Int, Swift.Bool])=> void): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_framer_set_stop_handler(param1: Network.OS_nw_framer, param2: (param0: (Network.OS_nw_framer))=> Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_framer_set_wakeup_handler(param1: Network.OS_nw_framer, param2: (param0: (Network.OS_nw_framer))=> void): void;
export var nw_framer_start_result_ready: Network.nw_framer_start_result_t
export var nw_framer_start_result_will_mark_ready: Network.nw_framer_start_result_t
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function nw_framer_write_output(param1: Network.OS_nw_framer, param2: Swift.UnsafePointer<Swift.UInt8>, param3: Swift.Int): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_framer_write_output_data(param1: Network.OS_nw_framer, param2: Dispatch.__DispatchData): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_framer_write_output_no_copy(param1: Network.OS_nw_framer, param2: Swift.Int): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_group_descriptor_add_endpoint(param1: Network.OS_nw_group_descriptor, param2: Network.OS_nw_endpoint): Swift.Bool;
/**
 * @paramLabel _
 */
export function nw_group_descriptor_create_multicast(param1: Network.OS_nw_endpoint): Network.OS_nw_group_descriptor;
/**
 * @paramLabel _
 */
export function nw_group_descriptor_create_multiplex(param1: Network.OS_nw_endpoint): Network.OS_nw_group_descriptor;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_group_descriptor_enumerate_endpoints(param1: Network.OS_nw_group_descriptor, param2: (param0: (Network.OS_nw_endpoint))=> Swift.Bool): void;
/**
 * @paramLabel _
 */
export function nw_interface_get_index(param1: Network.OS_nw_interface): Swift.UInt32;
/**
 * @paramLabel _
 */
export function nw_interface_get_name(param1: Network.OS_nw_interface): Swift.UnsafePointer<Swift.Int8>;
/**
 * @paramLabel _
 */
export function nw_interface_get_type(param1: Network.OS_nw_interface): Network.nw_interface_type_t;
export var nw_interface_radio_type_cell_cdma: Network.nw_interface_radio_type_t
export var nw_interface_radio_type_cell_endc_mmw: Network.nw_interface_radio_type_t
export var nw_interface_radio_type_cell_endc_sub6: Network.nw_interface_radio_type_t
export var nw_interface_radio_type_cell_evdo: Network.nw_interface_radio_type_t
export var nw_interface_radio_type_cell_gsm: Network.nw_interface_radio_type_t
export var nw_interface_radio_type_cell_lte: Network.nw_interface_radio_type_t
export var nw_interface_radio_type_cell_nr_sa_mmw: Network.nw_interface_radio_type_t
export var nw_interface_radio_type_cell_nr_sa_sub6: Network.nw_interface_radio_type_t
export var nw_interface_radio_type_cell_wcdma: Network.nw_interface_radio_type_t
export var nw_interface_radio_type_unknown: Network.nw_interface_radio_type_t
export var nw_interface_radio_type_wifi_a: Network.nw_interface_radio_type_t
export var nw_interface_radio_type_wifi_ac: Network.nw_interface_radio_type_t
export var nw_interface_radio_type_wifi_ax: Network.nw_interface_radio_type_t
export var nw_interface_radio_type_wifi_b: Network.nw_interface_radio_type_t
export var nw_interface_radio_type_wifi_g: Network.nw_interface_radio_type_t
export var nw_interface_radio_type_wifi_n: Network.nw_interface_radio_type_t
export var nw_interface_type_cellular: Network.nw_interface_type_t
export var nw_interface_type_loopback: Network.nw_interface_type_t
export var nw_interface_type_other: Network.nw_interface_type_t
export var nw_interface_type_wifi: Network.nw_interface_type_t
export var nw_interface_type_wired: Network.nw_interface_type_t
export function nw_ip_create_metadata(): Network.OS_nw_protocol_metadata;
export var nw_ip_ecn_flag_ce: Network.nw_ip_ecn_flag_t
export var nw_ip_ecn_flag_ect_0: Network.nw_ip_ecn_flag_t
export var nw_ip_ecn_flag_ect_1: Network.nw_ip_ecn_flag_t
export var nw_ip_ecn_flag_non_ect: Network.nw_ip_ecn_flag_t
export var nw_ip_local_address_preference_default: Network.nw_ip_local_address_preference_t
export var nw_ip_local_address_preference_stable: Network.nw_ip_local_address_preference_t
export var nw_ip_local_address_preference_temporary: Network.nw_ip_local_address_preference_t
/**
 * @paramLabel _
 */
export function nw_ip_metadata_get_ecn_flag(param1: Network.OS_nw_protocol_metadata): Network.nw_ip_ecn_flag_t;
/**
 * @paramLabel _
 */
export function nw_ip_metadata_get_receive_time(param1: Network.OS_nw_protocol_metadata): Swift.UInt64;
/**
 * @paramLabel _
 */
export function nw_ip_metadata_get_service_class(param1: Network.OS_nw_protocol_metadata): Network.nw_service_class_t;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_ip_metadata_set_ecn_flag(param1: Network.OS_nw_protocol_metadata, param2: Network.nw_ip_ecn_flag_t): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_ip_metadata_set_service_class(param1: Network.OS_nw_protocol_metadata, param2: Network.nw_service_class_t): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_ip_options_set_calculate_receive_time(param1: Network.OS_nw_protocol_options, param2: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_ip_options_set_disable_fragmentation(param1: Network.OS_nw_protocol_options, param2: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_ip_options_set_disable_multicast_loopback(param1: Network.OS_nw_protocol_options, param2: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_ip_options_set_hop_limit(param1: Network.OS_nw_protocol_options, param2: Swift.UInt8): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_ip_options_set_local_address_preference(param1: Network.OS_nw_protocol_options, param2: Network.nw_ip_local_address_preference_t): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_ip_options_set_use_minimum_mtu(param1: Network.OS_nw_protocol_options, param2: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_ip_options_set_version(param1: Network.OS_nw_protocol_options, param2: Network.nw_ip_version_t): void;
export var nw_ip_version_4: Network.nw_ip_version_t
export var nw_ip_version_6: Network.nw_ip_version_t
export var nw_ip_version_any: Network.nw_ip_version_t
/**
 * @paramLabel _
 */
export function nw_listener_cancel(param1: Network.OS_nw_listener): void;
/**
 * @paramLabel _
 */
export function nw_listener_create(param1: Network.OS_nw_parameters): Network.OS_nw_listener;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_listener_create_with_connection(param1: Network.OS_nw_connection, param2: Network.OS_nw_parameters): Network.OS_nw_listener;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_listener_create_with_port(param1: Swift.UnsafePointer<Swift.Int8>, param2: Network.OS_nw_parameters): Network.OS_nw_listener;
/**
 * @paramLabel _
 */
export function nw_listener_get_new_connection_limit(param1: Network.OS_nw_listener): Swift.UInt32;
/**
 * @paramLabel _
 */
export function nw_listener_get_port(param1: Network.OS_nw_listener): Swift.UInt16;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_listener_set_advertise_descriptor(param1: Network.OS_nw_listener, param2: Network.OS_nw_advertise_descriptor): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_listener_set_advertised_endpoint_changed_handler(param1: Network.OS_nw_listener, param2: (param0: [Network.OS_nw_endpoint, Swift.Bool])=> void): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_listener_set_new_connection_group_handler(param1: Network.OS_nw_listener, param2: (param0: (Network.OS_nw_connection_group))=> void): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_listener_set_new_connection_handler(param1: Network.OS_nw_listener, param2: (param0: (Network.OS_nw_connection))=> void): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_listener_set_new_connection_limit(param1: Network.OS_nw_listener, param2: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_listener_set_queue(param1: Network.OS_nw_listener, param2: Dispatch.DispatchQueue): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_listener_set_state_changed_handler(param1: Network.OS_nw_listener, param2: (param0: [Network.nw_listener_state_t, Network.OS_nw_error])=> void): void;
/**
 * @paramLabel _
 */
export function nw_listener_start(param1: Network.OS_nw_listener): void;
export var nw_listener_state_cancelled: Network.nw_listener_state_t
export var nw_listener_state_failed: Network.nw_listener_state_t
export var nw_listener_state_invalid: Network.nw_listener_state_t
export var nw_listener_state_ready: Network.nw_listener_state_t
export var nw_listener_state_waiting: Network.nw_listener_state_t
/**
 * @paramLabel _
 */
export function nw_multicast_group_descriptor_get_disable_unicast_traffic(param1: Network.OS_nw_group_descriptor): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_multicast_group_descriptor_set_disable_unicast_traffic(param1: Network.OS_nw_group_descriptor, param2: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_multicast_group_descriptor_set_specific_source(param1: Network.OS_nw_group_descriptor, param2: Network.OS_nw_endpoint): void;
export var nw_multipath_service_aggregate: Network.nw_multipath_service_t
export var nw_multipath_service_disabled: Network.nw_multipath_service_t
export var nw_multipath_service_handover: Network.nw_multipath_service_t
export var nw_multipath_service_interactive: Network.nw_multipath_service_t
export var nw_multipath_version_0: Network.nw_multipath_version_t
export var nw_multipath_version_1: Network.nw_multipath_version_t
export var nw_multipath_version_unspecified: Network.nw_multipath_version_t
/**
 * @paramLabel _
 */
export function nw_parameters_clear_prohibited_interface_types(param1: Network.OS_nw_parameters): void;
/**
 * @paramLabel _
 */
export function nw_parameters_clear_prohibited_interfaces(param1: Network.OS_nw_parameters): void;
/**
 * @paramLabel _
 */
export function nw_parameters_copy(param1: Network.OS_nw_parameters): Network.OS_nw_parameters;
/**
 * @paramLabel _
 */
export function nw_parameters_copy_default_protocol_stack(param1: Network.OS_nw_parameters): Network.OS_nw_protocol_stack;
/**
 * @paramLabel _
 */
export function nw_parameters_copy_local_endpoint(param1: Network.OS_nw_parameters): Network.OS_nw_endpoint;
/**
 * @paramLabel _
 */
export function nw_parameters_copy_required_interface(param1: Network.OS_nw_parameters): Network.OS_nw_interface;
export function nw_parameters_create(): Network.OS_nw_parameters;
export function nw_parameters_create_application_service(): Network.OS_nw_parameters;
/**
 * @paramLabel _
 */
export function nw_parameters_create_quic(param1: (param0: (Network.OS_nw_protocol_options))=> void): Network.OS_nw_parameters;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_parameters_create_secure_tcp(param1: (param0: (Network.OS_nw_protocol_options))=> void, param2: (param0: (Network.OS_nw_protocol_options))=> void): Network.OS_nw_parameters;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_parameters_create_secure_udp(param1: (param0: (Network.OS_nw_protocol_options))=> void, param2: (param0: (Network.OS_nw_protocol_options))=> void): Network.OS_nw_parameters;
export var nw_parameters_expired_dns_behavior_allow: Network.nw_parameters_expired_dns_behavior_t
export var nw_parameters_expired_dns_behavior_default: Network.nw_parameters_expired_dns_behavior_t
export var nw_parameters_expired_dns_behavior_prohibit: Network.nw_parameters_expired_dns_behavior_t
/**
 * @paramLabel _
 */
export function nw_parameters_get_attribution(param1: Network.OS_nw_parameters): Network.nw_parameters_attribution_t;
/**
 * @paramLabel _
 */
export function nw_parameters_get_expired_dns_behavior(param1: Network.OS_nw_parameters): Network.nw_parameters_expired_dns_behavior_t;
/**
 * @paramLabel _
 */
export function nw_parameters_get_fast_open_enabled(param1: Network.OS_nw_parameters): Swift.Bool;
/**
 * @paramLabel _
 */
export function nw_parameters_get_include_peer_to_peer(param1: Network.OS_nw_parameters): Swift.Bool;
/**
 * @paramLabel _
 */
export function nw_parameters_get_local_only(param1: Network.OS_nw_parameters): Swift.Bool;
/**
 * @paramLabel _
 */
export function nw_parameters_get_multipath_service(param1: Network.OS_nw_parameters): Network.nw_multipath_service_t;
/**
 * @paramLabel _
 */
export function nw_parameters_get_prefer_no_proxy(param1: Network.OS_nw_parameters): Swift.Bool;
/**
 * @paramLabel _
 */
export function nw_parameters_get_prohibit_constrained(param1: Network.OS_nw_parameters): Swift.Bool;
/**
 * @paramLabel _
 */
export function nw_parameters_get_prohibit_expensive(param1: Network.OS_nw_parameters): Swift.Bool;
/**
 * @paramLabel _
 */
export function nw_parameters_get_required_interface_type(param1: Network.OS_nw_parameters): Network.nw_interface_type_t;
/**
 * @paramLabel _
 */
export function nw_parameters_get_reuse_local_address(param1: Network.OS_nw_parameters): Swift.Bool;
/**
 * @paramLabel _
 */
export function nw_parameters_get_service_class(param1: Network.OS_nw_parameters): Network.nw_service_class_t;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_parameters_iterate_prohibited_interface_types(param1: Network.OS_nw_parameters, param2: (param0: (Network.nw_interface_type_t))=> Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_parameters_iterate_prohibited_interfaces(param1: Network.OS_nw_parameters, param2: (param0: (Network.OS_nw_interface))=> Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_parameters_prohibit_interface(param1: Network.OS_nw_parameters, param2: Network.OS_nw_interface): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_parameters_prohibit_interface_type(param1: Network.OS_nw_parameters, param2: Network.nw_interface_type_t): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_parameters_require_interface(param1: Network.OS_nw_parameters, param2: Network.OS_nw_interface): void;
/**
 * @paramLabel _
 */
export function nw_parameters_requires_dnssec_validation(param1: Network.OS_nw_parameters): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_parameters_set_attribution(param1: Network.OS_nw_parameters, param2: Network.nw_parameters_attribution_t): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_parameters_set_expired_dns_behavior(param1: Network.OS_nw_parameters, param2: Network.nw_parameters_expired_dns_behavior_t): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_parameters_set_fast_open_enabled(param1: Network.OS_nw_parameters, param2: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_parameters_set_include_peer_to_peer(param1: Network.OS_nw_parameters, param2: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_parameters_set_local_endpoint(param1: Network.OS_nw_parameters, param2: Network.OS_nw_endpoint): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_parameters_set_local_only(param1: Network.OS_nw_parameters, param2: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_parameters_set_multipath_service(param1: Network.OS_nw_parameters, param2: Network.nw_multipath_service_t): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_parameters_set_prefer_no_proxy(param1: Network.OS_nw_parameters, param2: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_parameters_set_privacy_context(param1: Network.OS_nw_parameters, param2: Network.OS_nw_privacy_context): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_parameters_set_prohibit_constrained(param1: Network.OS_nw_parameters, param2: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_parameters_set_prohibit_expensive(param1: Network.OS_nw_parameters, param2: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_parameters_set_required_interface_type(param1: Network.OS_nw_parameters, param2: Network.nw_interface_type_t): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_parameters_set_requires_dnssec_validation(param1: Network.OS_nw_parameters, param2: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_parameters_set_reuse_local_address(param1: Network.OS_nw_parameters, param2: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_parameters_set_service_class(param1: Network.OS_nw_parameters, param2: Network.nw_service_class_t): void;
/**
 * @paramLabel _
 */
export function nw_path_copy_effective_local_endpoint(param1: Network.OS_nw_path): Network.OS_nw_endpoint;
/**
 * @paramLabel _
 */
export function nw_path_copy_effective_remote_endpoint(param1: Network.OS_nw_path): Network.OS_nw_endpoint;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_path_enumerate_gateways(param1: Network.OS_nw_path, param2: (param0: (Network.OS_nw_endpoint))=> Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_path_enumerate_interfaces(param1: Network.OS_nw_path, param2: (param0: (Network.OS_nw_interface))=> Swift.Bool): void;
/**
 * @paramLabel _
 */
export function nw_path_get_status(param1: Network.OS_nw_path): Network.nw_path_status_t;
/**
 * @paramLabel _
 */
export function nw_path_get_unsatisfied_reason(param1: Network.OS_nw_path): Network.nw_path_unsatisfied_reason_t;
/**
 * @paramLabel _
 */
export function nw_path_has_dns(param1: Network.OS_nw_path): Swift.Bool;
/**
 * @paramLabel _
 */
export function nw_path_has_ipv4(param1: Network.OS_nw_path): Swift.Bool;
/**
 * @paramLabel _
 */
export function nw_path_has_ipv6(param1: Network.OS_nw_path): Swift.Bool;
/**
 * @paramLabel _
 */
export function nw_path_is_constrained(param1: Network.OS_nw_path): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_path_is_equal(param1: Network.OS_nw_path, param2: Network.OS_nw_path): Swift.Bool;
/**
 * @paramLabel _
 */
export function nw_path_is_expensive(param1: Network.OS_nw_path): Swift.Bool;
/**
 * @paramLabel _
 */
export function nw_path_monitor_cancel(param1: Network.OS_nw_path_monitor): void;
export function nw_path_monitor_create(): Network.OS_nw_path_monitor;
/**
 * @paramLabel _
 */
export function nw_path_monitor_create_with_type(param1: Network.nw_interface_type_t): Network.OS_nw_path_monitor;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_path_monitor_prohibit_interface_type(param1: Network.OS_nw_path_monitor, param2: Network.nw_interface_type_t): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_path_monitor_set_cancel_handler(param1: Network.OS_nw_path_monitor, param2: (param0: void)=> void): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_path_monitor_set_queue(param1: Network.OS_nw_path_monitor, param2: Dispatch.DispatchQueue): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_path_monitor_set_update_handler(param1: Network.OS_nw_path_monitor, param2: (param0: (Network.OS_nw_path))=> void): void;
/**
 * @paramLabel _
 */
export function nw_path_monitor_start(param1: Network.OS_nw_path_monitor): void;
export var nw_path_status_invalid: Network.nw_path_status_t
export var nw_path_status_satisfiable: Network.nw_path_status_t
export var nw_path_status_satisfied: Network.nw_path_status_t
export var nw_path_status_unsatisfied: Network.nw_path_status_t
export var nw_path_unsatisfied_reason_cellular_denied: Network.nw_path_unsatisfied_reason_t
export var nw_path_unsatisfied_reason_local_network_denied: Network.nw_path_unsatisfied_reason_t
export var nw_path_unsatisfied_reason_not_available: Network.nw_path_unsatisfied_reason_t
export var nw_path_unsatisfied_reason_wifi_denied: Network.nw_path_unsatisfied_reason_t
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_path_uses_interface_type(param1: Network.OS_nw_path, param2: Network.nw_interface_type_t): Swift.Bool;
/**
 * @paramLabel _
 */
export function nw_privacy_context_create(param1: Swift.UnsafePointer<Swift.Int8>): Network.OS_nw_privacy_context;
/**
 * @paramLabel _
 */
export function nw_privacy_context_disable_logging(param1: Network.OS_nw_privacy_context): void;
/**
 * @paramLabel _
 */
export function nw_privacy_context_flush_cache(param1: Network.OS_nw_privacy_context): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function nw_privacy_context_require_encrypted_name_resolution(param1: Network.OS_nw_privacy_context, param2: Swift.Bool, param3: Network.OS_nw_resolver_config): void;
export function nw_protocol_copy_ip_definition(): Network.OS_nw_protocol_definition;
export function nw_protocol_copy_quic_definition(): Network.OS_nw_protocol_definition;
export function nw_protocol_copy_tcp_definition(): Network.OS_nw_protocol_definition;
export function nw_protocol_copy_tls_definition(): Network.OS_nw_protocol_definition;
export function nw_protocol_copy_udp_definition(): Network.OS_nw_protocol_definition;
export function nw_protocol_copy_ws_definition(): Network.OS_nw_protocol_definition;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_protocol_definition_is_equal(param1: Network.OS_nw_protocol_definition, param2: Network.OS_nw_protocol_definition): Swift.Bool;
/**
 * @paramLabel _
 */
export function nw_protocol_metadata_copy_definition(param1: Network.OS_nw_protocol_metadata): Network.OS_nw_protocol_definition;
/**
 * @paramLabel _
 */
export function nw_protocol_metadata_is_framer_message(param1: Network.OS_nw_protocol_metadata): Swift.Bool;
/**
 * @paramLabel _
 */
export function nw_protocol_metadata_is_ip(param1: Network.OS_nw_protocol_metadata): Swift.Bool;
/**
 * @paramLabel _
 */
export function nw_protocol_metadata_is_quic(param1: Network.OS_nw_protocol_metadata): Swift.Bool;
/**
 * @paramLabel _
 */
export function nw_protocol_metadata_is_tcp(param1: Network.OS_nw_protocol_metadata): Swift.Bool;
/**
 * @paramLabel _
 */
export function nw_protocol_metadata_is_tls(param1: Network.OS_nw_protocol_metadata): Swift.Bool;
/**
 * @paramLabel _
 */
export function nw_protocol_metadata_is_udp(param1: Network.OS_nw_protocol_metadata): Swift.Bool;
/**
 * @paramLabel _
 */
export function nw_protocol_metadata_is_ws(param1: Network.OS_nw_protocol_metadata): Swift.Bool;
/**
 * @paramLabel _
 */
export function nw_protocol_options_copy_definition(param1: Network.OS_nw_protocol_options): Network.OS_nw_protocol_definition;
/**
 * @paramLabel _
 */
export function nw_protocol_options_is_quic(param1: Network.OS_nw_protocol_options): Swift.Bool;
/**
 * @paramLabel _
 */
export function nw_protocol_stack_clear_application_protocols(param1: Network.OS_nw_protocol_stack): void;
/**
 * @paramLabel _
 */
export function nw_protocol_stack_copy_internet_protocol(param1: Network.OS_nw_protocol_stack): Network.OS_nw_protocol_options;
/**
 * @paramLabel _
 */
export function nw_protocol_stack_copy_transport_protocol(param1: Network.OS_nw_protocol_stack): Network.OS_nw_protocol_options;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_protocol_stack_iterate_application_protocols(param1: Network.OS_nw_protocol_stack, param2: (param0: (Network.OS_nw_protocol_options))=> void): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_protocol_stack_prepend_application_protocol(param1: Network.OS_nw_protocol_stack, param2: Network.OS_nw_protocol_options): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_protocol_stack_set_transport_protocol(param1: Network.OS_nw_protocol_stack, param2: Network.OS_nw_protocol_options): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_quic_add_tls_application_protocol(param1: Network.OS_nw_protocol_options, param2: Swift.UnsafePointer<Swift.Int8>): void;
/**
 * @paramLabel _
 */
export function nw_quic_copy_sec_protocol_metadata(param1: Network.OS_nw_protocol_metadata): Security.OS_sec_protocol_metadata;
/**
 * @paramLabel _
 */
export function nw_quic_copy_sec_protocol_options(param1: Network.OS_nw_protocol_options): Security.OS_sec_protocol_options;
export function nw_quic_create_options(): Network.OS_nw_protocol_options;
/**
 * @paramLabel _
 */
export function nw_quic_get_application_error(param1: Network.OS_nw_protocol_metadata): Swift.UInt64;
/**
 * @paramLabel _
 */
export function nw_quic_get_application_error_reason(param1: Network.OS_nw_protocol_metadata): Swift.UnsafePointer<Swift.Int8>;
/**
 * @paramLabel _
 */
export function nw_quic_get_idle_timeout(param1: Network.OS_nw_protocol_options): Swift.UInt32;
/**
 * @paramLabel _
 */
export function nw_quic_get_initial_max_data(param1: Network.OS_nw_protocol_options): Swift.UInt64;
/**
 * @paramLabel _
 */
export function nw_quic_get_initial_max_stream_data_bidirectional_local(param1: Network.OS_nw_protocol_options): Swift.UInt64;
/**
 * @paramLabel _
 */
export function nw_quic_get_initial_max_stream_data_bidirectional_remote(param1: Network.OS_nw_protocol_options): Swift.UInt64;
/**
 * @paramLabel _
 */
export function nw_quic_get_initial_max_stream_data_unidirectional(param1: Network.OS_nw_protocol_options): Swift.UInt64;
/**
 * @paramLabel _
 */
export function nw_quic_get_initial_max_streams_bidirectional(param1: Network.OS_nw_protocol_options): Swift.UInt64;
/**
 * @paramLabel _
 */
export function nw_quic_get_initial_max_streams_unidirectional(param1: Network.OS_nw_protocol_options): Swift.UInt64;
/**
 * @paramLabel _
 */
export function nw_quic_get_keepalive_interval(param1: Network.OS_nw_protocol_metadata): Swift.UInt16;
/**
 * @paramLabel _
 */
export function nw_quic_get_local_max_streams_bidirectional(param1: Network.OS_nw_protocol_metadata): Swift.UInt64;
/**
 * @paramLabel _
 */
export function nw_quic_get_local_max_streams_unidirectional(param1: Network.OS_nw_protocol_metadata): Swift.UInt64;
/**
 * @paramLabel _
 */
export function nw_quic_get_max_datagram_frame_size(param1: Network.OS_nw_protocol_options): Swift.UInt16;
/**
 * @paramLabel _
 */
export function nw_quic_get_max_udp_payload_size(param1: Network.OS_nw_protocol_options): Swift.UInt16;
/**
 * @paramLabel _
 */
export function nw_quic_get_remote_idle_timeout(param1: Network.OS_nw_protocol_metadata): Swift.UInt64;
/**
 * @paramLabel _
 */
export function nw_quic_get_remote_max_streams_bidirectional(param1: Network.OS_nw_protocol_metadata): Swift.UInt64;
/**
 * @paramLabel _
 */
export function nw_quic_get_remote_max_streams_unidirectional(param1: Network.OS_nw_protocol_metadata): Swift.UInt64;
/**
 * @paramLabel _
 */
export function nw_quic_get_stream_application_error(param1: Network.OS_nw_protocol_metadata): Swift.UInt64;
/**
 * @paramLabel _
 */
export function nw_quic_get_stream_id(param1: Network.OS_nw_protocol_metadata): Swift.UInt64;
/**
 * @paramLabel _
 */
export function nw_quic_get_stream_is_datagram(param1: Network.OS_nw_protocol_options): Swift.Bool;
/**
 * @paramLabel _
 */
export function nw_quic_get_stream_is_unidirectional(param1: Network.OS_nw_protocol_options): Swift.Bool;
/**
 * @paramLabel _
 */
export function nw_quic_get_stream_type(param1: Network.OS_nw_protocol_metadata): Swift.UInt8;
/**
 * @paramLabel _
 */
export function nw_quic_get_stream_usable_datagram_frame_size(param1: Network.OS_nw_protocol_metadata): Swift.UInt16;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function nw_quic_set_application_error(param1: Network.OS_nw_protocol_metadata, param2: Swift.UInt64, param3: Swift.UnsafePointer<Swift.Int8>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_quic_set_idle_timeout(param1: Network.OS_nw_protocol_options, param2: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_quic_set_initial_max_data(param1: Network.OS_nw_protocol_options, param2: Swift.UInt64): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_quic_set_initial_max_stream_data_bidirectional_local(param1: Network.OS_nw_protocol_options, param2: Swift.UInt64): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_quic_set_initial_max_stream_data_bidirectional_remote(param1: Network.OS_nw_protocol_options, param2: Swift.UInt64): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_quic_set_initial_max_stream_data_unidirectional(param1: Network.OS_nw_protocol_options, param2: Swift.UInt64): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_quic_set_initial_max_streams_bidirectional(param1: Network.OS_nw_protocol_options, param2: Swift.UInt64): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_quic_set_initial_max_streams_unidirectional(param1: Network.OS_nw_protocol_options, param2: Swift.UInt64): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_quic_set_keepalive_interval(param1: Network.OS_nw_protocol_metadata, param2: Swift.UInt16): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_quic_set_local_max_streams_bidirectional(param1: Network.OS_nw_protocol_metadata, param2: Swift.UInt64): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_quic_set_local_max_streams_unidirectional(param1: Network.OS_nw_protocol_metadata, param2: Swift.UInt64): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_quic_set_max_datagram_frame_size(param1: Network.OS_nw_protocol_options, param2: Swift.UInt16): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_quic_set_max_udp_payload_size(param1: Network.OS_nw_protocol_options, param2: Swift.UInt16): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_quic_set_stream_application_error(param1: Network.OS_nw_protocol_metadata, param2: Swift.UInt64): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_quic_set_stream_is_datagram(param1: Network.OS_nw_protocol_options, param2: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_quic_set_stream_is_unidirectional(param1: Network.OS_nw_protocol_options, param2: Swift.Bool): void;
export var nw_quic_stream_type_bidirectional: Network.nw_quic_stream_type_t
export var nw_quic_stream_type_unidirectional: Network.nw_quic_stream_type_t
export var nw_quic_stream_type_unknown: Network.nw_quic_stream_type_t
export var nw_report_resolution_protocol_https: Network.nw_report_resolution_protocol_t
export var nw_report_resolution_protocol_tcp: Network.nw_report_resolution_protocol_t
export var nw_report_resolution_protocol_tls: Network.nw_report_resolution_protocol_t
export var nw_report_resolution_protocol_udp: Network.nw_report_resolution_protocol_t
export var nw_report_resolution_protocol_unknown: Network.nw_report_resolution_protocol_t
export var nw_report_resolution_source_cache: Network.nw_report_resolution_source_t
export var nw_report_resolution_source_expired_cache: Network.nw_report_resolution_source_t
export var nw_report_resolution_source_query: Network.nw_report_resolution_source_t
/**
 * @paramLabel _
 */
export function nw_resolution_report_copy_preferred_endpoint(param1: Network.OS_nw_resolution_report): Network.OS_nw_endpoint;
/**
 * @paramLabel _
 */
export function nw_resolution_report_copy_successful_endpoint(param1: Network.OS_nw_resolution_report): Network.OS_nw_endpoint;
/**
 * @paramLabel _
 */
export function nw_resolution_report_get_endpoint_count(param1: Network.OS_nw_resolution_report): Swift.UInt32;
/**
 * @paramLabel _
 */
export function nw_resolution_report_get_milliseconds(param1: Network.OS_nw_resolution_report): Swift.UInt64;
/**
 * @paramLabel _
 */
export function nw_resolution_report_get_protocol(param1: Network.OS_nw_resolution_report): Network.nw_report_resolution_protocol_t;
/**
 * @paramLabel _
 */
export function nw_resolution_report_get_source(param1: Network.OS_nw_resolution_report): Network.nw_report_resolution_source_t;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_resolver_config_add_server_address(param1: Network.OS_nw_resolver_config, param2: Network.OS_nw_endpoint): void;
/**
 * @paramLabel _
 */
export function nw_resolver_config_create_https(param1: Network.OS_nw_endpoint): Network.OS_nw_resolver_config;
/**
 * @paramLabel _
 */
export function nw_resolver_config_create_tls(param1: Network.OS_nw_endpoint): Network.OS_nw_resolver_config;
export var nw_service_class_background: Network.nw_service_class_t
export var nw_service_class_best_effort: Network.nw_service_class_t
export var nw_service_class_interactive_video: Network.nw_service_class_t
export var nw_service_class_interactive_voice: Network.nw_service_class_t
export var nw_service_class_responsive_data: Network.nw_service_class_t
export var nw_service_class_signaling: Network.nw_service_class_t
export function nw_tcp_create_options(): Network.OS_nw_protocol_options;
/**
 * @paramLabel _
 */
export function nw_tcp_get_available_receive_buffer(param1: Network.OS_nw_protocol_metadata): Swift.UInt32;
/**
 * @paramLabel _
 */
export function nw_tcp_get_available_send_buffer(param1: Network.OS_nw_protocol_metadata): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_tcp_options_set_connection_timeout(param1: Network.OS_nw_protocol_options, param2: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_tcp_options_set_disable_ack_stretching(param1: Network.OS_nw_protocol_options, param2: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_tcp_options_set_disable_ecn(param1: Network.OS_nw_protocol_options, param2: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_tcp_options_set_enable_fast_open(param1: Network.OS_nw_protocol_options, param2: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_tcp_options_set_enable_keepalive(param1: Network.OS_nw_protocol_options, param2: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_tcp_options_set_keepalive_count(param1: Network.OS_nw_protocol_options, param2: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_tcp_options_set_keepalive_idle_time(param1: Network.OS_nw_protocol_options, param2: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_tcp_options_set_keepalive_interval(param1: Network.OS_nw_protocol_options, param2: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_tcp_options_set_maximum_segment_size(param1: Network.OS_nw_protocol_options, param2: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_tcp_options_set_multipath_force_version(param1: Network.OS_nw_protocol_options, param2: Network.nw_multipath_version_t): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_tcp_options_set_no_delay(param1: Network.OS_nw_protocol_options, param2: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_tcp_options_set_no_options(param1: Network.OS_nw_protocol_options, param2: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_tcp_options_set_no_push(param1: Network.OS_nw_protocol_options, param2: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_tcp_options_set_persist_timeout(param1: Network.OS_nw_protocol_options, param2: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_tcp_options_set_retransmit_connection_drop_time(param1: Network.OS_nw_protocol_options, param2: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_tcp_options_set_retransmit_fin_drop(param1: Network.OS_nw_protocol_options, param2: Swift.Bool): void;
/**
 * @paramLabel _
 */
export function nw_tls_copy_sec_protocol_metadata(param1: Network.OS_nw_protocol_metadata): Security.OS_sec_protocol_metadata;
/**
 * @paramLabel _
 */
export function nw_tls_copy_sec_protocol_options(param1: Network.OS_nw_protocol_options): Security.OS_sec_protocol_options;
export function nw_tls_create_options(): Network.OS_nw_protocol_options;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_txt_record_access_bytes(param1: Network.OS_nw_txt_record, param2: (param0: [Swift.UnsafePointer<Swift.UInt8>, Swift.Int])=> Swift.Bool): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function nw_txt_record_access_key(param1: Network.OS_nw_txt_record, param2: Swift.UnsafePointer<Swift.Int8>, param3: (param0: [Swift.UnsafePointer<Swift.Int8>, Network.nw_txt_record_find_key_t, Swift.UnsafePointer<Swift.UInt8>, Swift.Int])=> Swift.Bool): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_txt_record_apply(param1: Network.OS_nw_txt_record, param2: (param0: [Swift.UnsafePointer<Swift.Int8>, Network.nw_txt_record_find_key_t, Swift.UnsafePointer<Swift.UInt8>, Swift.Int])=> Swift.Bool): Swift.Bool;
/**
 * @paramLabel _
 */
export function nw_txt_record_copy(param1: Network.OS_nw_txt_record): Network.OS_nw_txt_record;
export function nw_txt_record_create_dictionary(): Network.OS_nw_txt_record;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_txt_record_create_with_bytes(param1: Swift.UnsafePointer<Swift.UInt8>, param2: Swift.Int): Network.OS_nw_txt_record;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_txt_record_find_key(param1: Network.OS_nw_txt_record, param2: Swift.UnsafePointer<Swift.Int8>): Network.nw_txt_record_find_key_t;
export var nw_txt_record_find_key_empty_value: Network.nw_txt_record_find_key_t
export var nw_txt_record_find_key_invalid: Network.nw_txt_record_find_key_t
export var nw_txt_record_find_key_no_value: Network.nw_txt_record_find_key_t
export var nw_txt_record_find_key_non_empty_value: Network.nw_txt_record_find_key_t
export var nw_txt_record_find_key_not_present: Network.nw_txt_record_find_key_t
/**
 * @paramLabel _
 */
export function nw_txt_record_get_key_count(param1: Network.OS_nw_txt_record): Swift.Int;
/**
 * @paramLabel _
 */
export function nw_txt_record_is_dictionary(param1: Network.OS_nw_txt_record): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_txt_record_is_equal(param1: Network.OS_nw_txt_record, param2: Network.OS_nw_txt_record): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_txt_record_remove_key(param1: Network.OS_nw_txt_record, param2: Swift.UnsafePointer<Swift.Int8>): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function nw_txt_record_set_key(param1: Network.OS_nw_txt_record, param2: Swift.UnsafePointer<Swift.Int8>, param3: Swift.UnsafePointer<Swift.UInt8>, param4: Swift.Int): Swift.Bool;
export function nw_udp_create_metadata(): Network.OS_nw_protocol_metadata;
export function nw_udp_create_options(): Network.OS_nw_protocol_options;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_udp_options_set_prefer_no_checksum(param1: Network.OS_nw_protocol_options, param2: Swift.Bool): void;
export var nw_ws_close_code_abnormal_closure: Network.nw_ws_close_code_t
export var nw_ws_close_code_going_away: Network.nw_ws_close_code_t
export var nw_ws_close_code_internal_server_error: Network.nw_ws_close_code_t
export var nw_ws_close_code_invalid_frame_payload_data: Network.nw_ws_close_code_t
export var nw_ws_close_code_mandatory_extension: Network.nw_ws_close_code_t
export var nw_ws_close_code_message_too_big: Network.nw_ws_close_code_t
export var nw_ws_close_code_no_status_received: Network.nw_ws_close_code_t
export var nw_ws_close_code_normal_closure: Network.nw_ws_close_code_t
export var nw_ws_close_code_policy_violation: Network.nw_ws_close_code_t
export var nw_ws_close_code_protocol_error: Network.nw_ws_close_code_t
export var nw_ws_close_code_tls_handshake: Network.nw_ws_close_code_t
export var nw_ws_close_code_unsupported_data: Network.nw_ws_close_code_t
/**
 * @paramLabel _
 */
export function nw_ws_create_metadata(param1: Network.nw_ws_opcode_t): Network.OS_nw_protocol_metadata;
/**
 * @paramLabel _
 */
export function nw_ws_create_options(param1: Network.nw_ws_version_t): Network.OS_nw_protocol_options;
/**
 * @paramLabel _
 */
export function nw_ws_metadata_copy_server_response(param1: Network.OS_nw_protocol_metadata): Network.OS_nw_ws_response;
/**
 * @paramLabel _
 */
export function nw_ws_metadata_get_close_code(param1: Network.OS_nw_protocol_metadata): Network.nw_ws_close_code_t;
/**
 * @paramLabel _
 */
export function nw_ws_metadata_get_opcode(param1: Network.OS_nw_protocol_metadata): Network.nw_ws_opcode_t;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_ws_metadata_set_close_code(param1: Network.OS_nw_protocol_metadata, param2: Network.nw_ws_close_code_t): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function nw_ws_metadata_set_pong_handler(param1: Network.OS_nw_protocol_metadata, param2: Dispatch.DispatchQueue, param3: (param0: (Network.OS_nw_error))=> void): void;
export var nw_ws_opcode_binary: Network.nw_ws_opcode_t
export var nw_ws_opcode_close: Network.nw_ws_opcode_t
export var nw_ws_opcode_cont: Network.nw_ws_opcode_t
export var nw_ws_opcode_invalid: Network.nw_ws_opcode_t
export var nw_ws_opcode_ping: Network.nw_ws_opcode_t
export var nw_ws_opcode_pong: Network.nw_ws_opcode_t
export var nw_ws_opcode_text: Network.nw_ws_opcode_t
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function nw_ws_options_add_additional_header(param1: Network.OS_nw_protocol_options, param2: Swift.UnsafePointer<Swift.Int8>, param3: Swift.UnsafePointer<Swift.Int8>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_ws_options_add_subprotocol(param1: Network.OS_nw_protocol_options, param2: Swift.UnsafePointer<Swift.Int8>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_ws_options_set_auto_reply_ping(param1: Network.OS_nw_protocol_options, param2: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function nw_ws_options_set_client_request_handler(param1: Network.OS_nw_protocol_options, param2: Dispatch.DispatchQueue, param3: (param0: (Network.OS_nw_ws_request))=> Network.OS_nw_ws_response): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_ws_options_set_maximum_message_size(param1: Network.OS_nw_protocol_options, param2: Swift.Int): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_ws_options_set_skip_handshake(param1: Network.OS_nw_protocol_options, param2: Swift.Bool): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_ws_request_enumerate_additional_headers(param1: Network.OS_nw_ws_request, param2: (param0: [Swift.UnsafePointer<Swift.Int8>, Swift.UnsafePointer<Swift.Int8>])=> Swift.Bool): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_ws_request_enumerate_subprotocols(param1: Network.OS_nw_ws_request, param2: (param0: (Swift.UnsafePointer<Swift.Int8>))=> Swift.Bool): Swift.Bool;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function nw_ws_response_add_additional_header(param1: Network.OS_nw_ws_response, param2: Swift.UnsafePointer<Swift.Int8>, param3: Swift.UnsafePointer<Swift.Int8>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_ws_response_create(param1: Network.nw_ws_response_status_t, param2: Swift.UnsafePointer<Swift.Int8>): Network.OS_nw_ws_response;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function nw_ws_response_enumerate_additional_headers(param1: Network.OS_nw_ws_response, param2: (param0: [Swift.UnsafePointer<Swift.Int8>, Swift.UnsafePointer<Swift.Int8>])=> Swift.Bool): Swift.Bool;
/**
 * @paramLabel _
 */
export function nw_ws_response_get_selected_subprotocol(param1: Network.OS_nw_ws_response): Swift.UnsafePointer<Swift.Int8>;
/**
 * @paramLabel _
 */
export function nw_ws_response_get_status(param1: Network.OS_nw_ws_response): Network.nw_ws_response_status_t;
export var nw_ws_response_status_accept: Network.nw_ws_response_status_t
export var nw_ws_response_status_invalid: Network.nw_ws_response_status_t
export var nw_ws_response_status_reject: Network.nw_ws_response_status_t
export var nw_ws_version_13: Network.nw_ws_version_t
export var nw_ws_version_invalid: Network.nw_ws_version_t
export var NW_FRAMER_CREATE_FLAGS_DEFAULT: Swift.Int32
export var NW_FRAMER_WAKEUP_TIME_FOREVER: Swift.UInt64
export var NW_LISTENER_INFINITE_CONNECTION_LIMIT: Swift.UInt32
export var NW_NOT_i386_MAC: Swift.Int32