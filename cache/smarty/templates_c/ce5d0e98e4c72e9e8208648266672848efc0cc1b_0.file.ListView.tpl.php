<?php
/* Smarty version 4.5.6, created on 2026-01-23 09:07:22
  from '/home/avinash/Downloads/SuiteCRM-7.15.0/include/SugarFields/Fields/Bool/ListView.tpl' */

/* @var Smarty_Internal_Template $_smarty_tpl */
if ($_smarty_tpl->_decodeProperties($_smarty_tpl, array (
  'version' => '4.5.6',
  'unifunc' => 'content_69733a4ae79f69_08409275',
  'has_nocache_code' => false,
  'file_dependency' => 
  array (
    'ce5d0e98e4c72e9e8208648266672848efc0cc1b' => 
    array (
      0 => '/home/avinash/Downloads/SuiteCRM-7.15.0/include/SugarFields/Fields/Bool/ListView.tpl',
      1 => 1766054345,
      2 => 'file',
    ),
  ),
  'includes' => 
  array (
  ),
),false)) {
function content_69733a4ae79f69_08409275 (Smarty_Internal_Template $_smarty_tpl) {
?>
    <?php if (strval($_smarty_tpl->tpl_vars['parentFieldArray']->value[$_smarty_tpl->tpl_vars['col']->value]) == "1" || strval($_smarty_tpl->tpl_vars['parentFieldArray']->value[$_smarty_tpl->tpl_vars['col']->value]) == "yes" || strval($_smarty_tpl->tpl_vars['parentFieldArray']->value[$_smarty_tpl->tpl_vars['col']->value]) == "on") {
$_smarty_tpl->_assignInScope('checked', 'checked="checked"');
} else {
$_smarty_tpl->_assignInScope('checked', '');
}?>
<input type="checkbox" class="checkbox" disabled="true" <?php echo $_smarty_tpl->tpl_vars['checked']->value;?>
>
<?php }
}
