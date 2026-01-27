<?php
/* Smarty version 4.5.6, created on 2026-01-23 11:24:55
  from '/home/avinash/Downloads/SuiteCRM-7.15.0/cache/include/InlineEditing/LeadsEditViewphone_mobile.tpl' */

/* @var Smarty_Internal_Template $_smarty_tpl */
if ($_smarty_tpl->_decodeProperties($_smarty_tpl, array (
  'version' => '4.5.6',
  'unifunc' => 'content_69735a8766a490_98222639',
  'has_nocache_code' => false,
  'file_dependency' => 
  array (
    '34dc16e80484b709b60dbdadc2dd84ec2fe389eb' => 
    array (
      0 => '/home/avinash/Downloads/SuiteCRM-7.15.0/cache/include/InlineEditing/LeadsEditViewphone_mobile.tpl',
      1 => 1769167495,
      2 => 'file',
    ),
  ),
  'includes' => 
  array (
  ),
),false)) {
function content_69735a8766a490_98222639 (Smarty_Internal_Template $_smarty_tpl) {
?>

<?php if (!(isset($_smarty_tpl->tpl_vars['fields']->value['phone_mobile']['value']))) {
$_smarty_tpl->_assignInScope('value', $_smarty_tpl->tpl_vars['fields']->value['phone_mobile']['default_value']);
} else {
$_smarty_tpl->_assignInScope('value', $_smarty_tpl->tpl_vars['fields']->value['phone_mobile']['value']);
}?>  

<input type='text' name='<?php echo $_smarty_tpl->tpl_vars['fields']->value['phone_mobile']['name'];?>
' id='<?php echo $_smarty_tpl->tpl_vars['fields']->value['phone_mobile']['name'];?>
' size='30' maxlength='100' value='<?php echo $_smarty_tpl->tpl_vars['value']->value;?>
' title='' tabindex='1'	  class="phone" >

<?php }
}
