<?php
/*
Plugin Name: Kidkie Admin Menu Pop
Plugin URI: https://github.com/Kidkie/Kidkie-Admin-Menu-Pop
Description: Plugin built for developers for handling visibility of Admin Bar and Edit-link when logged in.
Version: 2
Author: Martin Ekelund
Author URI: https://github.com/Kidkie/
License: Released under the MIT license
*/

if (!defined('ABSPATH')) {
    exit;
}

if(!function_exists('kidkie_enqueue_scripts')) {
	function kidkie_enqueue_scripts() {
		if ( is_user_logged_in() ) {
			$url = plugins_url();
			wp_register_script( 'add-ampop-js', $url . '/kidkie-am-pop/assets/kidkie-am-pop.js',array(),'2',true );
			wp_register_style( 'add-ampop-css', $url . '/kidkie-am-pop/assets/kidkie-am-pop.css','','2','screen' );
			wp_enqueue_script( 'add-ampop-js' );
			wp_enqueue_style( 'add-ampop-css' );
		}
	}
	add_action( 'wp_enqueue_scripts', 'kidkie_enqueue_scripts' );
}
