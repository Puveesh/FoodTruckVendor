package com.example.backend.configuration;

import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import io.swagger.v3.oas.models.servers.Server;

@Configuration
public class swaggerconfig {
    @Bean
    public OpenAPI openAPI(){
        return new OpenAPI()
                .info(new Info()
                        .title("Food Truck Vendor API")
                        .description("API documentation for Food Truck Vendor application")
                        .version("1.0.0")
                        .contact(new Contact()
                            .name("Puveesh Keshav M")
                            .email("727724eucs197@skcet.ac.in")
                            .url("https://puveeshportfolio.vercel.app/"))
                        .license(new License()
                            .name("Apache 2.0")
                            .url("https://www.apache.org/licenses/LICENSE-2.0")))
                .servers(
                    List.of(
                        new Server()
                        .url("http://localhost:8080").description("Local server")
                    )
                );
    }
}


// @Tag(name="Food Truck Vendor API", description="Operations related to Food Truck Vendors");
// @Operation(method="POST", summary="Add a new food truck vendor", description="Adds a new food truck vendor to the system")
// @ApiResponse(responseCode="201", description="Vendor added successfully")
// @Parameter(name="vendor", description="The food truck vendor to be added", required=true)
// @Schema(description="Food Truck Vendor Details", example="{\"name\":\"HotWheels\",\"cuisineSpecialties\":\"Chinese\",\"operatingRegion\":\"Chennai\",\"menuHighlights\":\"Chicken Shawarma\",\"phoneNumber\":\"9876543210\"}")