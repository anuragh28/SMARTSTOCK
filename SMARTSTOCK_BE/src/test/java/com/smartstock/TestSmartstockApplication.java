package com.smartstock;

import org.springframework.boot.SpringApplication;

public class TestSmartstockApplication {

	public static void main(String[] args) {
		SpringApplication.from(SmartstockApplication::main).with(TestcontainersConfiguration.class).run(args);
	}

}
