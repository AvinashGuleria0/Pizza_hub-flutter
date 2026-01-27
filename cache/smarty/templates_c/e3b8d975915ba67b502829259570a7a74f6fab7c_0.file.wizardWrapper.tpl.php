<?php
/* Smarty version 4.5.6, created on 2026-01-23 09:55:15
  from '/home/avinash/Downloads/SuiteCRM-7.15.0/modules/Import/tpls/wizardWrapper.tpl' */

/* @var Smarty_Internal_Template $_smarty_tpl */
if ($_smarty_tpl->_decodeProperties($_smarty_tpl, array (
  'version' => '4.5.6',
  'unifunc' => 'content_69734583eb7a64_08985460',
  'has_nocache_code' => false,
  'file_dependency' => 
  array (
    'e3b8d975915ba67b502829259570a7a74f6fab7c' => 
    array (
      0 => '/home/avinash/Downloads/SuiteCRM-7.15.0/modules/Import/tpls/wizardWrapper.tpl',
      1 => 1766054345,
      2 => 'file',
    ),
  ),
  'includes' => 
  array (
  ),
),false)) {
function content_69734583eb7a64_08985460 (Smarty_Internal_Template $_smarty_tpl) {
$_smarty_tpl->_checkPlugins(array(0=>array('file'=>'/home/avinash/Downloads/SuiteCRM-7.15.0/include/Smarty/plugins/function.sugar_getjspath.php','function'=>'smarty_function_sugar_getjspath',),));
?>

<style>

.moduleTitle h2
{
    font-size: 18px;
}

</style>
<?php echo '<script'; ?>
 type="text/javascript" src="<?php echo smarty_function_sugar_getjspath(array('file'=>'cache/include/javascript/sugar_grp_yui_widgets.js'),$_smarty_tpl);?>
"><?php echo '</script'; ?>
>
<div class="dashletPanelMenu wizard">
    <div class="bd">
            <div class="screen">
                <?php echo $_smarty_tpl->tpl_vars['MODULE_TITLE']->value;?>

                <br>
                <?php echo $_smarty_tpl->tpl_vars['CONTENT']->value;?>

            </div>
    </div>
</div>

<?php echo '<script'; ?>
>
<?php echo $_smarty_tpl->tpl_vars['JAVASCRIPT']->value;?>

<?php echo '</script'; ?>
><?php }
}
