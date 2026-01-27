<?php
/* Smarty version 4.5.6, created on 2026-01-23 09:55:42
  from '/home/avinash/Downloads/SuiteCRM-7.15.0/modules/Administration/PDF/buttons.tpl' */

/* @var Smarty_Internal_Template $_smarty_tpl */
if ($_smarty_tpl->_decodeProperties($_smarty_tpl, array (
  'version' => '4.5.6',
  'unifunc' => 'content_6973459e738e40_78648668',
  'has_nocache_code' => false,
  'file_dependency' => 
  array (
    '1e08d689d3834d09baf84d14126bb5e69017c273' => 
    array (
      0 => '/home/avinash/Downloads/SuiteCRM-7.15.0/modules/Administration/PDF/buttons.tpl',
      1 => 1766054345,
      2 => 'file',
    ),
  ),
  'includes' => 
  array (
  ),
),false)) {
function content_6973459e738e40_78648668 (Smarty_Internal_Template $_smarty_tpl) {
?><input title="<?php echo $_smarty_tpl->tpl_vars['APP']->value['LBL_SAVE_BUTTON_TITLE'];?>
"
       accessKey="<?php echo $_smarty_tpl->tpl_vars['APP']->value['LBL_SAVE_BUTTON_KEY'];?>
"
       class="button primary"
       type="submit"
       name="save"
       onclick="return check_form('ConfigureSettings');"
       value="<?php echo $_smarty_tpl->tpl_vars['APP']->value['LBL_SAVE_BUTTON_LABEL'];?>
">&nbsp;
<input title="<?php echo $_smarty_tpl->tpl_vars['APP']->value['LBL_CANCEL_BUTTON_TITLE'];?>
"
       onclick="document.location.href='index.php?module=Administration&action=index'"
       class="button"
       type="button"
       name="cancel"
       value="<?php echo $_smarty_tpl->tpl_vars['APP']->value['LBL_CANCEL_BUTTON_LABEL'];?>
">
<?php }
}
