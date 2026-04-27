package com.example.etudiants_api;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.netflix.eureka.EnableEurekaClient;

@SpringBootApplication
@EnableEurekaClient
public class EtudiantsApiApplication {

	public static void main(String[] args) {
		SpringApplication.run(EtudiantsApiApplication.class, args);
	}

}
