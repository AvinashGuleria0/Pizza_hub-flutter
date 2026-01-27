<?php
/* Smarty version 4.5.6, created on 2026-01-23 11:24:49
  from '/home/avinash/Downloads/SuiteCRM-7.15.0/cache/include/InlineEditing/LeadsEditViewaccount_name.tpl' */

/* @var Smarty_Internal_Template $_smarty_tpl */
if ($_smarty_tpl->_decodeProperties($_smarty_tpl, array (
  'version' => '4.5.6',
  'unifunc' => 'content_69735a81d48f43_08689314',
  'has_nocache_code' => false,
  'file_dependency' => 
  array (
    '67d123b3f4d1a0405cd28e13e453e709b37c725b' => 
    array (
      0 => '/home/avinash/Downloads/SuiteCRM-7.15.0/cache/include/InlineEditing/LeadsEditViewaccount_name.tpl',
      1 => 1769167489,
      2 => 'file',
    ),
  ),
  'includes' => 
  array (
  ),
),false)) {
function content_69735a81d48f43_08689314 (Smarty_Internal_Template $_smarty_tpl) {
if (!(isset($_smarty_tpl->tpl_vars['fields']->value['account_name']['value']))) {
$_smarty_tpl->_assignInScope('value', $_smarty_tpl->tpl_vars['fields']->value['account_name']['default_value']);
} else {
$_smarty_tpl->_assignInScope('value', $_smarty_tpl->tpl_vars['fields']->value['account_name']['value']);
}?>
<input type='text' name='<?php echo $_smarty_tpl->tpl_vars['fields']->value['account_name']['name'];?>
'
    id='<?php echo $_smarty_tpl->tpl_vars['fields']->value['account_name']['name'];?>
' size='30'
    maxlength='255'        value='<?php echo $_smarty_tpl->tpl_vars['value']->value;?>
' title=''  tabindex='1'      >
<?php }
}
