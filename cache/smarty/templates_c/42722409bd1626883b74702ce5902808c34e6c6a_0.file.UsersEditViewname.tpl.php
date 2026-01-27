<?php
/* Smarty version 4.5.6, created on 2026-01-24 06:57:18
  from '/home/avinash/Downloads/SuiteCRM-7.15.0/cache/include/InlineEditing/UsersEditViewname.tpl' */

/* @var Smarty_Internal_Template $_smarty_tpl */
if ($_smarty_tpl->_decodeProperties($_smarty_tpl, array (
  'version' => '4.5.6',
  'unifunc' => 'content_69746d4e286b45_50927231',
  'has_nocache_code' => false,
  'file_dependency' => 
  array (
    '42722409bd1626883b74702ce5902808c34e6c6a' => 
    array (
      0 => '/home/avinash/Downloads/SuiteCRM-7.15.0/cache/include/InlineEditing/UsersEditViewname.tpl',
      1 => 1769237838,
      2 => 'file',
    ),
  ),
  'includes' => 
  array (
  ),
),false)) {
function content_69746d4e286b45_50927231 (Smarty_Internal_Template $_smarty_tpl) {
if (!(isset($_smarty_tpl->tpl_vars['fields']->value['name']['value']))) {
$_smarty_tpl->_assignInScope('value', $_smarty_tpl->tpl_vars['fields']->value['name']['default_value']);
} else {
$_smarty_tpl->_assignInScope('value', $_smarty_tpl->tpl_vars['fields']->value['name']['value']);
}?>
<input type='text' name='<?php echo $_smarty_tpl->tpl_vars['fields']->value['name']['name'];?>
'
    id='<?php echo $_smarty_tpl->tpl_vars['fields']->value['name']['name'];?>
' size='30'
    maxlength='510'        value='<?php echo $_smarty_tpl->tpl_vars['value']->value;?>
' title=''  tabindex='1'      >
<?php }
}
