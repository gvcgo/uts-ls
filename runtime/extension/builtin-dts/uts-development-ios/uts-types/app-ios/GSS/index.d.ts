export * from "./gss_iov_buffer_desc_struct"
export * from "./gss_channel_bindings_struct"
export * from "./gss_buffer_set_desc_struct"
export * from "./gss_buffer_desc_struct"
export * from "./gss_OID_set_desc_struct"
export * from "./gss_OID_desc_struct"

import * as GSS from 'GSS';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';

/**
 * @paramLabel _
 */
export function GSSCreateCredentialFromUUID(param1: CoreFoundation.CFUUID): Swift.OpaquePointer;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GSSCreateError(param1: Swift.UnsafePointer<GSS.gss_OID_desc_struct>, param2: Swift.UInt32, param3: Swift.UInt32): Swift.Unmanaged<CoreFoundation.CFError>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function GSSCreateName(param1: AnyObject, param2: Swift.UnsafePointer<GSS.gss_OID_desc_struct>, param3: Swift.UnsafeMutablePointer): Swift.OpaquePointer;
/**
 * @paramLabel _
 */
export function GSSCredentialCopyName(param1: Swift.OpaquePointer): Swift.OpaquePointer;
/**
 * @paramLabel _
 */
export function GSSCredentialCopyUUID(param1: Swift.OpaquePointer): Swift.Unmanaged<CoreFoundation.CFUUID>;
/**
 * @paramLabel _
 */
export function GSSCredentialGetLifetime(param1: Swift.OpaquePointer): Swift.UInt32;
/**
 * @paramLabel _
 */
export function GSSNameCreateDisplayString(param1: Swift.OpaquePointer): Swift.Unmanaged<CoreFoundation.CFString>;
export var __gss_appl_lkdc_supported_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_attr_local_login_user: GSS.gss_buffer_desc_struct
export var __gss_c_cred_certificate_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_cred_diag_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_cred_get_default_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_cred_heimbase_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_cred_password_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_cred_renew_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_cred_secidentity_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_cred_set_default_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_cred_validate_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ctx_pfs_x_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_inq_sspi_session_key_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_inq_win2k_pac_x_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ma_auth_init_anon_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ma_auth_init_init_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ma_auth_init_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ma_auth_targ_anon_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ma_auth_targ_init_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ma_auth_targ_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ma_cbindings_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ma_compress_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ma_conf_prot_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ma_ctx_trans_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ma_deleg_cred_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ma_deprecated_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ma_integ_prot_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ma_itok_framed_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ma_mech_composite_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ma_mech_concrete_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ma_mech_description_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ma_mech_glue_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ma_mech_name_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ma_mech_nego_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ma_mech_pseudo_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ma_mic_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ma_not_dflt_mech_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ma_not_mech_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ma_oos_det_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ma_pfs_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ma_prot_ready_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ma_replay_det_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ma_sasl_mech_name_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ma_wrap_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_nt_anonymous_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_nt_dn_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_nt_export_name_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_nt_hostbased_service_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_nt_hostbased_service_x_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_nt_machine_uid_name_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_nt_ntlm_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_nt_string_uid_name_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_nt_user_name_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_nt_uuid_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ntlm_force_v1_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ntlm_guest_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ntlm_reset_keys_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ntlm_session_key_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ntlm_support_channelbindings_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ntlm_support_lm2_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ntlm_v1_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_ntlm_v2_oid_desc: GSS.gss_OID_desc_struct
export var __gss_c_peer_has_updated_spnego_oid_desc: GSS.gss_OID_desc_struct
export var __gss_iakerb_mechanism_oid_desc: GSS.gss_OID_desc_struct
export var __gss_krb5_ccache_name_x_oid_desc: GSS.gss_OID_desc_struct
export var __gss_krb5_compat_des3_mic_x_oid_desc: GSS.gss_OID_desc_struct
export var __gss_krb5_copy_ccache_x_oid_desc: GSS.gss_OID_desc_struct
export var __gss_krb5_cred_no_ci_flags_x_oid_desc: GSS.gss_OID_desc_struct
export var __gss_krb5_export_lucid_context_v1_x_oid_desc: GSS.gss_OID_desc_struct
export var __gss_krb5_export_lucid_context_x_oid_desc: GSS.gss_OID_desc_struct
export var __gss_krb5_extract_authz_data_from_sec_context_x_oid_desc: GSS.gss_OID_desc_struct
export var __gss_krb5_get_acceptor_subkey_x_oid_desc: GSS.gss_OID_desc_struct
export var __gss_krb5_get_authtime_x_oid_desc: GSS.gss_OID_desc_struct
export var __gss_krb5_get_initiator_subkey_x_oid_desc: GSS.gss_OID_desc_struct
export var __gss_krb5_get_service_keyblock_x_oid_desc: GSS.gss_OID_desc_struct
export var __gss_krb5_get_subkey_x_oid_desc: GSS.gss_OID_desc_struct
export var __gss_krb5_get_time_offset_x_oid_desc: GSS.gss_OID_desc_struct
export var __gss_krb5_get_tkt_flags_x_oid_desc: GSS.gss_OID_desc_struct
export var __gss_krb5_import_cred_x_oid_desc: GSS.gss_OID_desc_struct
export var __gss_krb5_mechanism_oid_desc: GSS.gss_OID_desc_struct
export var __gss_krb5_nt_principal_name_oid_desc: GSS.gss_OID_desc_struct
export var __gss_krb5_nt_principal_name_referral_oid_desc: GSS.gss_OID_desc_struct
export var __gss_krb5_nt_principal_oid_desc: GSS.gss_OID_desc_struct
export var __gss_krb5_plugin_register_x_oid_desc: GSS.gss_OID_desc_struct
export var __gss_krb5_register_acceptor_identity_x_oid_desc: GSS.gss_OID_desc_struct
export var __gss_krb5_send_to_kdc_x_oid_desc: GSS.gss_OID_desc_struct
export var __gss_krb5_set_allowable_enctypes_x_oid_desc: GSS.gss_OID_desc_struct
export var __gss_krb5_set_default_realm_x_oid_desc: GSS.gss_OID_desc_struct
export var __gss_krb5_set_dns_canonicalize_x_oid_desc: GSS.gss_OID_desc_struct
export var __gss_krb5_set_time_offset_x_oid_desc: GSS.gss_OID_desc_struct
export var __gss_netlogon_mechanism_oid_desc: GSS.gss_OID_desc_struct
export var __gss_netlogon_nt_netbios_dns_name_oid_desc: GSS.gss_OID_desc_struct
export var __gss_netlogon_set_session_key_x_oid_desc: GSS.gss_OID_desc_struct
export var __gss_netlogon_set_sign_algorithm_x_oid_desc: GSS.gss_OID_desc_struct
export var __gss_ntlm_get_session_key_x_oid_desc: GSS.gss_OID_desc_struct
export var __gss_ntlm_mechanism_oid_desc: GSS.gss_OID_desc_struct
export var __gss_pku2u_mechanism_oid_desc: GSS.gss_OID_desc_struct
export var __gss_sasl_digest_md5_mechanism_oid_desc: GSS.gss_OID_desc_struct
export var __gss_scram_mechanism_oid_desc: GSS.gss_OID_desc_struct
export var __gss_spnego_mechanism_oid_desc: GSS.gss_OID_desc_struct
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_aapl_change_password(param1: Swift.OpaquePointer, param2: Swift.UnsafePointer<GSS.gss_OID_desc_struct>, param3: CoreFoundation.CFDictionary, param4: Swift.UnsafeMutablePointer): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_aapl_initial_cred(param1: Swift.OpaquePointer, param2: Swift.UnsafePointer<GSS.gss_OID_desc_struct>, param3: CoreFoundation.CFDictionary, param4: Swift.UnsafeMutablePointer, param5: Swift.UnsafeMutablePointer): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_accept_sec_context(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.UnsafeMutablePointer, param3: Swift.OpaquePointer, param4: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>, param5: Swift.UnsafeMutablePointer<GSS.gss_channel_bindings_struct>, param6: Swift.UnsafeMutablePointer, param7: Swift.UnsafeMutablePointer, param8: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>, param9: Swift.UnsafeMutablePointer<Swift.UInt32>, param10: Swift.UnsafeMutablePointer<Swift.UInt32>, param11: Swift.UnsafeMutablePointer): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_acquire_cred(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.OpaquePointer, param3: Swift.UInt32, param4: Swift.UnsafeMutablePointer<GSS.gss_OID_set_desc_struct>, param5: Swift.Int32, param6: Swift.UnsafeMutablePointer, param7: Swift.UnsafeMutablePointer, param8: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_acquire_cred_with_password(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.OpaquePointer, param3: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>, param4: Swift.UInt32, param5: Swift.UnsafeMutablePointer<GSS.gss_OID_set_desc_struct>, param6: Swift.Int32, param7: Swift.UnsafeMutablePointer, param8: Swift.UnsafeMutablePointer, param9: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_add_buffer_set_member(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_add_cred(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.OpaquePointer, param3: Swift.OpaquePointer, param4: Swift.UnsafeMutablePointer<GSS.gss_OID_desc_struct>, param5: Swift.Int32, param6: Swift.UInt32, param7: Swift.UInt32, param8: Swift.UnsafeMutablePointer, param9: Swift.UnsafeMutablePointer, param10: Swift.UnsafeMutablePointer<Swift.UInt32>, param11: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_add_oid_set_member(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.UnsafePointer<GSS.gss_OID_desc_struct>, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_canonicalize_name(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.OpaquePointer, param3: Swift.UnsafeMutablePointer<GSS.gss_OID_desc_struct>, param4: Swift.UnsafeMutablePointer): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_compare_name(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.OpaquePointer, param3: Swift.OpaquePointer, param4: Swift.UnsafeMutablePointer<Swift.Int32>): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_context_time(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.OpaquePointer, param3: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function gss_create_empty_buffer_set(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.UnsafeMutablePointer): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function gss_create_empty_oid_set(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.UnsafeMutablePointer): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_decapsulate_token(param1: Swift.UnsafePointer<GSS.gss_buffer_desc_struct>, param2: Swift.UnsafePointer<GSS.gss_OID_desc_struct>, param3: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_delete_sec_context(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.UnsafeMutablePointer, param3: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function gss_destroy_cred(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.UnsafeMutablePointer): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_display_mech_attr(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.UnsafePointer<GSS.gss_OID_desc_struct>, param3: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>, param4: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>, param5: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_display_name(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.OpaquePointer, param3: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>, param4: Swift.UnsafeMutablePointer): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_display_status(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.UInt32, param3: Swift.Int32, param4: Swift.UnsafeMutablePointer<GSS.gss_OID_desc_struct>, param5: Swift.UnsafeMutablePointer<Swift.UInt32>, param6: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_duplicate_name(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.OpaquePointer, param3: Swift.UnsafeMutablePointer): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_encapsulate_token(param1: Swift.UnsafePointer<GSS.gss_buffer_desc_struct>, param2: Swift.UnsafePointer<GSS.gss_OID_desc_struct>, param3: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_export_cred(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.OpaquePointer, param3: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_export_name(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.OpaquePointer, param3: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_export_sec_context(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.UnsafeMutablePointer, param3: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_get_mic(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.OpaquePointer, param3: Swift.UInt32, param4: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>, param5: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_import_cred(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>, param3: Swift.UnsafeMutablePointer): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_import_name(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>, param3: Swift.UnsafePointer<GSS.gss_OID_desc_struct>, param4: Swift.UnsafeMutablePointer): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_import_sec_context(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>, param3: Swift.UnsafeMutablePointer): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function gss_indicate_mechs(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.UnsafeMutablePointer): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_indicate_mechs_by_attrs(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.UnsafePointer<GSS.gss_OID_set_desc_struct>, param3: Swift.UnsafePointer<GSS.gss_OID_set_desc_struct>, param4: Swift.UnsafePointer<GSS.gss_OID_set_desc_struct>, param5: Swift.UnsafeMutablePointer): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_init_sec_context(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.OpaquePointer, param3: Swift.UnsafeMutablePointer, param4: Swift.OpaquePointer, param5: Swift.UnsafeMutablePointer<GSS.gss_OID_desc_struct>, param6: Swift.UInt32, param7: Swift.UInt32, param8: Swift.UnsafeMutablePointer<GSS.gss_channel_bindings_struct>, param9: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>, param10: Swift.UnsafeMutablePointer, param11: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>, param12: Swift.UnsafeMutablePointer<Swift.UInt32>, param13: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_inquire_attrs_for_mech(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.UnsafePointer<GSS.gss_OID_desc_struct>, param3: Swift.UnsafeMutablePointer, param4: Swift.UnsafeMutablePointer): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_inquire_context(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.OpaquePointer, param3: Swift.UnsafeMutablePointer, param4: Swift.UnsafeMutablePointer, param5: Swift.UnsafeMutablePointer<Swift.UInt32>, param6: Swift.UnsafeMutablePointer, param7: Swift.UnsafeMutablePointer<Swift.UInt32>, param8: Swift.UnsafeMutablePointer<Swift.Int32>, param9: Swift.UnsafeMutablePointer<Swift.Int32>): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_inquire_cred(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.OpaquePointer, param3: Swift.UnsafeMutablePointer, param4: Swift.UnsafeMutablePointer<Swift.UInt32>, param5: Swift.UnsafeMutablePointer<Swift.Int32>, param6: Swift.UnsafeMutablePointer): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_inquire_cred_by_mech(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.OpaquePointer, param3: Swift.UnsafeMutablePointer<GSS.gss_OID_desc_struct>, param4: Swift.UnsafeMutablePointer, param5: Swift.UnsafeMutablePointer<Swift.UInt32>, param6: Swift.UnsafeMutablePointer<Swift.UInt32>, param7: Swift.UnsafeMutablePointer<Swift.Int32>): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_inquire_cred_by_oid(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.OpaquePointer, param3: Swift.UnsafeMutablePointer<GSS.gss_OID_desc_struct>, param4: Swift.UnsafeMutablePointer): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_inquire_mech_for_saslname(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>, param3: Swift.UnsafeMutablePointer): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_inquire_mechs_for_name(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.OpaquePointer, param3: Swift.UnsafeMutablePointer): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_inquire_name(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.OpaquePointer, param3: Swift.UnsafeMutablePointer<Swift.Int32>, param4: Swift.UnsafeMutablePointer, param5: Swift.UnsafeMutablePointer): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_inquire_names_for_mech(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.UnsafePointer<GSS.gss_OID_desc_struct>, param3: Swift.UnsafeMutablePointer): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_inquire_saslname_for_mech(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.UnsafeMutablePointer<GSS.gss_OID_desc_struct>, param3: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>, param4: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>, param5: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_inquire_sec_context_by_oid(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.OpaquePointer, param3: Swift.UnsafeMutablePointer<GSS.gss_OID_desc_struct>, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_iter_creds(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.UInt32, param3: Swift.UnsafePointer<GSS.gss_OID_desc_struct>, param4: (param0: [Swift.UnsafeMutablePointer<GSS.gss_OID_desc_struct>, Swift.OpaquePointer])=> void): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_iter_creds_f(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.UInt32, param3: Swift.UnsafePointer<GSS.gss_OID_desc_struct>, param4: Swift.UnsafeMutableRawPointer, param5: (param0: [Swift.UnsafeMutableRawPointer, Swift.UnsafeMutablePointer<GSS.gss_OID_desc_struct>, Swift.OpaquePointer])=> void): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_krb5_ccache_name(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.UnsafePointer<Swift.Int8>, param3: Swift.UnsafeMutablePointer): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_krb5_export_lucid_sec_context(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.UnsafeMutablePointer, param3: Swift.UInt32, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutableRawPointer>): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function gss_krb5_free_lucid_sec_context(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.UnsafeMutableRawPointer): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_krb5_set_allowable_enctypes(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.OpaquePointer, param3: Swift.UInt32, param4: Swift.UnsafeMutablePointer<Swift.Int32>): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function gss_oid_equal(param1: Swift.UnsafePointer<GSS.gss_OID_desc_struct>, param2: Swift.UnsafePointer<GSS.gss_OID_desc_struct>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_oid_to_str(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.UnsafeMutablePointer<GSS.gss_OID_desc_struct>, param3: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_process_context_token(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.OpaquePointer, param3: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_pseudo_random(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.OpaquePointer, param3: Swift.Int32, param4: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>, param5: Swift.Int, param6: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function gss_release_buffer(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function gss_release_buffer_set(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.UnsafeMutablePointer): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function gss_release_cred(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.UnsafeMutablePointer): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function gss_release_name(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.UnsafeMutablePointer): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function gss_release_oid_set(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.UnsafeMutablePointer): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_set_cred_option(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.UnsafeMutablePointer, param3: Swift.UnsafeMutablePointer<GSS.gss_OID_desc_struct>, param4: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_set_sec_context_option(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.UnsafeMutablePointer<Swift.OpaquePointer>, param3: Swift.UnsafeMutablePointer<GSS.gss_OID_desc_struct>, param4: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_test_oid_set_member(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.UnsafePointer<GSS.gss_OID_desc_struct>, param3: Swift.UnsafeMutablePointer<GSS.gss_OID_set_desc_struct>, param4: Swift.UnsafeMutablePointer<Swift.Int32>): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_unwrap(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.OpaquePointer, param3: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>, param4: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>, param5: Swift.UnsafeMutablePointer<Swift.Int32>, param6: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function gss_userok(param1: Swift.OpaquePointer, param2: Swift.UnsafePointer<Swift.Int8>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_verify_mic(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.OpaquePointer, param3: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>, param4: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>, param5: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_wrap(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.OpaquePointer, param3: Swift.Int32, param4: Swift.UInt32, param5: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>, param6: Swift.UnsafeMutablePointer<Swift.Int32>, param7: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gss_wrap_size_limit(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.OpaquePointer, param3: Swift.Int32, param4: Swift.UInt32, param5: Swift.UInt32, param6: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function gsskrb5_extract_authz_data_from_sec_context(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.OpaquePointer, param3: Swift.Int32, param4: Swift.UnsafeMutablePointer<GSS.gss_buffer_desc_struct>): Swift.UInt32;
/**
 * @paramLabel _
 */
export function gsskrb5_register_acceptor_identity(param1: Swift.UnsafePointer<Swift.Int8>): Swift.UInt32;
/**
 * @paramLabel _
 */
export function krb5_gss_register_acceptor_identity(param1: Swift.UnsafePointer<Swift.Int8>): Swift.UInt32;
export var GSS_C_ACCEPT: Swift.Int32
export var GSS_C_AF_APPLETALK: Swift.Int32
export var GSS_C_AF_BSC: Swift.Int32
export var GSS_C_AF_CCITT: Swift.Int32
export var GSS_C_AF_CHAOS: Swift.Int32
export var GSS_C_AF_DATAKIT: Swift.Int32
export var GSS_C_AF_DECnet: Swift.Int32
export var GSS_C_AF_DLI: Swift.Int32
export var GSS_C_AF_DSS: Swift.Int32
export var GSS_C_AF_ECMA: Swift.Int32
export var GSS_C_AF_HYLINK: Swift.Int32
export var GSS_C_AF_IMPLINK: Swift.Int32
export var GSS_C_AF_INET: Swift.Int32
export var GSS_C_AF_INET6: Swift.Int32
export var GSS_C_AF_LAT: Swift.Int32
export var GSS_C_AF_LOCAL: Swift.Int32
export var GSS_C_AF_NBS: Swift.Int32
export var GSS_C_AF_NS: Swift.Int32
export var GSS_C_AF_NULLADDR: Swift.Int32
export var GSS_C_AF_OSI: Swift.Int32
export var GSS_C_AF_PUP: Swift.Int32
export var GSS_C_AF_SNA: Swift.Int32
export var GSS_C_AF_UNSPEC: Swift.Int32
export var GSS_C_AF_X25: Swift.Int32
export var GSS_C_ANON_FLAG: Swift.Int32
export var GSS_C_BOTH: Swift.Int32
export var GSS_C_CALLING_ERROR_MASK: Swift.UInt
export var GSS_C_CALLING_ERROR_OFFSET: Swift.Int32
export var GSS_C_CONF_FLAG: Swift.Int32
export var GSS_C_CRED_NO_UI: Swift.Int32
export var GSS_C_DCE_STYLE: Swift.Int32
export var GSS_C_DELEG_FLAG: Swift.Int32
export var GSS_C_DELEG_POLICY_FLAG: Swift.Int32
export var GSS_C_EXTENDED_ERROR_FLAG: Swift.Int32
export var GSS_C_GSS_CODE: Swift.Int32
export var GSS_C_IDENTIFY_FLAG: Swift.Int32
export var GSS_C_INDEFINITE: Swift.UInt
export var GSS_C_INITIATE: Swift.Int32
export var GSS_C_INTEG_FLAG: Swift.Int32
export var GSS_C_MECH_CODE: Swift.Int32
export var GSS_C_MUTUAL_FLAG: Swift.Int32
export var GSS_C_OPTION_MASK: Swift.Int32
export var GSS_C_PRF_KEY_FULL: Swift.Int32
export var GSS_C_PRF_KEY_PARTIAL: Swift.Int32
export var GSS_C_PROT_READY_FLAG: Swift.Int32
export var GSS_C_QOP_DEFAULT: Swift.Int32
export var GSS_C_REPLAY_FLAG: Swift.Int32
export var GSS_C_ROUTINE_ERROR_MASK: Swift.UInt
export var GSS_C_ROUTINE_ERROR_OFFSET: Swift.Int32
export var GSS_C_SEQUENCE_FLAG: Swift.Int32
export var GSS_C_SUPPLEMENTARY_MASK: Swift.UInt
export var GSS_C_SUPPLEMENTARY_OFFSET: Swift.Int32
export var GSS_C_TRANS_FLAG: Swift.Int32
export var GSS_IOV_BUFFER_FLAG_ALLOCATE: Swift.Int32
export var GSS_IOV_BUFFER_FLAG_ALLOCATED: Swift.Int32
export var GSS_IOV_BUFFER_TYPE_DATA: Swift.Int32
export var GSS_IOV_BUFFER_TYPE_EMPTY: Swift.Int32
export var GSS_IOV_BUFFER_TYPE_FLAG_ALLOCATE: Swift.Int32
export var GSS_IOV_BUFFER_TYPE_FLAG_ALLOCATED: Swift.Int32
export var GSS_IOV_BUFFER_TYPE_FLAG_MASK: Swift.UInt32
export var GSS_IOV_BUFFER_TYPE_HEADER: Swift.Int32
export var GSS_IOV_BUFFER_TYPE_MECH_PARAMS: Swift.Int32
export var GSS_IOV_BUFFER_TYPE_PADDING: Swift.Int32
export var GSS_IOV_BUFFER_TYPE_SIGN_ONLY: Swift.Int32
export var GSS_IOV_BUFFER_TYPE_STREAM: Swift.Int32
export var GSS_IOV_BUFFER_TYPE_TRAILER: Swift.Int32
export var GSS_KRB5_CONF_C_QOP_DES: Swift.Int32
export var GSS_KRB5_CONF_C_QOP_DES3_KD: Swift.Int32
export var GSS_S_BAD_BINDINGS: Swift.UInt
export var GSS_S_BAD_MECH: Swift.UInt
export var GSS_S_BAD_MECH_ATTR: Swift.UInt
export var GSS_S_BAD_MIC: Swift.UInt
export var GSS_S_BAD_NAME: Swift.UInt
export var GSS_S_BAD_NAMETYPE: Swift.UInt
export var GSS_S_BAD_QOP: Swift.UInt
export var GSS_S_BAD_SIG: Swift.UInt
export var GSS_S_BAD_STATUS: Swift.UInt
export var GSS_S_CALL_BAD_STRUCTURE: Swift.UInt
export var GSS_S_CALL_INACCESSIBLE_READ: Swift.UInt
export var GSS_S_CALL_INACCESSIBLE_WRITE: Swift.UInt
export var GSS_S_COMPLETE: Swift.Int32
export var GSS_S_CONTEXT_EXPIRED: Swift.UInt
export var GSS_S_CREDENTIALS_EXPIRED: Swift.UInt
export var GSS_S_CRED_UNAVAIL: Swift.UInt
export var GSS_S_DEFECTIVE_CREDENTIAL: Swift.UInt
export var GSS_S_DEFECTIVE_TOKEN: Swift.UInt
export var GSS_S_DUPLICATE_ELEMENT: Swift.UInt
export var GSS_S_FAILURE: Swift.UInt
export var GSS_S_NAME_NOT_MN: Swift.UInt
export var GSS_S_NO_CONTEXT: Swift.UInt
export var GSS_S_NO_CRED: Swift.UInt
export var GSS_S_UNAUTHORIZED: Swift.UInt
export var GSS_S_UNAVAILABLE: Swift.UInt
export var kGSSChangePasswordNewPassword: Swift.String
export var kGSSChangePasswordOldPassword: Swift.String
export var kGSSCredentialUsage: Swift.String
export var kGSSICAppIdentifierACL: Swift.String
export var kGSSICAppleSourceApp: Swift.String
export var kGSSICAppleSourceAppAuditToken: Swift.String
export var kGSSICAppleSourceAppPID: Swift.String
export var kGSSICAppleSourceAppSigningIdentity: Swift.String
export var kGSSICAuthenticationContext: Swift.String
export var kGSSICCertificate: Swift.String
export var kGSSICCreateNewCredential: Swift.String
export var kGSSICKerberosCacheName: Swift.String
export var kGSSICLKDCHostname: Swift.String
export var kGSSICPassword: Swift.String
export var kGSSICSiteName: Swift.String
export var kGSSICVerifyCredential: Swift.String
export var kGSSICVerifyCredentialAcceptorName: Swift.String
export var kGSS_C_ACCEPT: Swift.String
export var kGSS_C_BOTH: Swift.String
export var kGSS_C_INITIATE: Swift.String