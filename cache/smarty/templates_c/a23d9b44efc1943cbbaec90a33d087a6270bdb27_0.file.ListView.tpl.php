<?php
/* Smarty version 4.5.6, created on 2026-01-23 08:06:44
  from '/home/avinash/Downloads/SuiteCRM-7.15.0/include/SugarFields/Fields/Base/ListView.tpl' */

/* @var Smarty_Internal_Template $_smarty_tpl */
if ($_smarty_tpl->_decodeProperties($_smarty_tpl, array (
  'version' => '4.5.6',
  'unifunc' => 'content_69732c144df2a0_16157302',
  'has_nocache_code' => false,
  'file_dependency' => 
  array (
    'a23d9b44efc1943cbbaec90a33d087a6270bdb27' => 
    array (
      0 => '/home/avinash/Downloads/SuiteCRM-7.15.0/include/SugarFields/Fields/Base/ListView.tpl',
      1 => 1766054345,
      2 => 'file',
    ),
  ),
  'includes' => 
  array (
  ),
),false)) {
function content_69732c144df2a0_16157302 (Smarty_Internal_Template $_smarty_tpl) {
$_smarty_tpl->_checkPlugins(array(0=>array('file'=>'/home/avinash/Downloads/SuiteCRM-7.15.0/include/Smarty/plugins/function.sugar_fetch.php','function'=>'smarty_function_sugar_fetch',),));
?>

<?php echo smarty_function_sugar_fetch(array('object'=>$_smarty_tpl->tpl_vars['parentFieldArray']->value,'key'=>$_smarty_tpl->tpl_vars['col']->value),$_smarty_tpl);?>

<?php }
}
