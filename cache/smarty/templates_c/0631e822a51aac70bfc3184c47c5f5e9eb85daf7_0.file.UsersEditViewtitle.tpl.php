<?php
/* Smarty version 4.5.6, created on 2026-01-24 06:57:19
  from '/home/avinash/Downloads/SuiteCRM-7.15.0/cache/include/InlineEditing/UsersEditViewtitle.tpl' */

/* @var Smarty_Internal_Template $_smarty_tpl */
if ($_smarty_tpl->_decodeProperties($_smarty_tpl, array (
  'version' => '4.5.6',
  'unifunc' => 'content_69746d4fe8e886_13485267',
  'has_nocache_code' => false,
  'file_dependency' => 
  array (
    '0631e822a51aac70bfc3184c47c5f5e9eb85daf7' => 
    array (
      0 => '/home/avinash/Downloads/SuiteCRM-7.15.0/cache/include/InlineEditing/UsersEditViewtitle.tpl',
      1 => 1769237839,
      2 => 'file',
    ),
  ),
  'includes' => 
  array (
  ),
),false)) {
function content_69746d4fe8e886_13485267 (Smarty_Internal_Template $_smarty_tpl) {
if (!(isset($_smarty_tpl->tpl_vars['fields']->value['title']['value']))) {
$_smarty_tpl->_assignInScope('value', $_smarty_tpl->tpl_vars['fields']->value['title']['default_value']);
} else {
$_smarty_tpl->_assignInScope('value', $_smarty_tpl->tpl_vars['fields']->value['title']['value']);
}?>
<input type='text' name='<?php echo $_smarty_tpl->tpl_vars['fields']->value['title']['name'];?>
'
    id='<?php echo $_smarty_tpl->tpl_vars['fields']->value['title']['name'];?>
' size='30'
    maxlength='50'        value='<?php echo $_smarty_tpl->tpl_vars['value']->value;?>
' title=''  tabindex='1'      >
<?php }
}
