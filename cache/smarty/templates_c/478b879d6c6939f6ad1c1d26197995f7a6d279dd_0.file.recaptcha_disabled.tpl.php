<?php
/* Smarty version 4.5.6, created on 2026-01-23 08:06:23
  from '/home/avinash/Downloads/SuiteCRM-7.15.0/include/utils/recaptcha_disabled.tpl' */

/* @var Smarty_Internal_Template $_smarty_tpl */
if ($_smarty_tpl->_decodeProperties($_smarty_tpl, array (
  'version' => '4.5.6',
  'unifunc' => 'content_69732bff61b9e1_73552904',
  'has_nocache_code' => false,
  'file_dependency' => 
  array (
    '478b879d6c6939f6ad1c1d26197995f7a6d279dd' => 
    array (
      0 => '/home/avinash/Downloads/SuiteCRM-7.15.0/include/utils/recaptcha_disabled.tpl',
      1 => 1766054345,
      2 => 'file',
    ),
  ),
  'includes' => 
  array (
  ),
),false)) {
function content_69732bff61b9e1_73552904 (Smarty_Internal_Template $_smarty_tpl) {
echo '<script'; ?>
>

  /**
   * Login Screen Validation
   */
  function validateAndSubmit() {
      generatepwd();
    }

  /**
   * Password reset screen validation
   */
  function validateCaptchaAndSubmit() {
      document.getElementById('username_password').value = document.getElementById('new_password').value;
      document.getElementById('ChangePasswordForm').submit();
    }
<?php echo '</script'; ?>
>
<?php }
}
