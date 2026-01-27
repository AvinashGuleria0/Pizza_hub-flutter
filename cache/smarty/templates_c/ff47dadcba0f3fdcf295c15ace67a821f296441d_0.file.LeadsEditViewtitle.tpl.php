<?php
/* Smarty version 4.5.6, created on 2026-01-23 11:24:44
  from '/home/avinash/Downloads/SuiteCRM-7.15.0/cache/include/InlineEditing/LeadsEditViewtitle.tpl' */

/* @var Smarty_Internal_Template $_smarty_tpl */
if ($_smarty_tpl->_decodeProperties($_smarty_tpl, array (
  'version' => '4.5.6',
  'unifunc' => 'content_69735a7cce13b6_42573129',
  'has_nocache_code' => false,
  'file_dependency' => 
  array (
    'ff47dadcba0f3fdcf295c15ace67a821f296441d' => 
    array (
      0 => '/home/avinash/Downloads/SuiteCRM-7.15.0/cache/include/InlineEditing/LeadsEditViewtitle.tpl',
      1 => 1769167484,
      2 => 'file',
    ),
  ),
  'includes' => 
  array (
  ),
),false)) {
function content_69735a7cce13b6_42573129 (Smarty_Internal_Template $_smarty_tpl) {
if (!(isset($_smarty_tpl->tpl_vars['fields']->value['title']['value']))) {
$_smarty_tpl->_assignInScope('value', $_smarty_tpl->tpl_vars['fields']->value['title']['default_value']);
} else {
$_smarty_tpl->_assignInScope('value', $_smarty_tpl->tpl_vars['fields']->value['title']['value']);
}?>
<input type='text' name='<?php echo $_smarty_tpl->tpl_vars['fields']->value['title']['name'];?>
'
    id='<?php echo $_smarty_tpl->tpl_vars['fields']->value['title']['name'];?>
' size='30'
    maxlength='100'        value='<?php echo $_smarty_tpl->tpl_vars['value']->value;?>
' title=''  tabindex='1'      >
<?php }
}
