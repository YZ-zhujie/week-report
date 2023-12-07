package com.mengyunzhi.weekReport.dto;

import com.mengyunzhi.weekReport.entity.Role;
import lombok.Data;

import javax.validation.constraints.NotBlank;

public class UserDto {
    @Data
    public static class SaveRequest {
        @NotBlank(message = "name must not be Blank")
        private String name;

        @NotBlank(message = "username must not be Blank")
        private String username;

        @NotBlank(message = "contactPhone must not be Blank")
        private String contactPhone;

        private Role role;
    }

    @Data
    public static class UpdateRequest extends SaveRequest{}

    @Data
    public static class UpdateStateRequest {
       private Boolean status;
    }

    @Data
    public static class UpdatePassword {
        private String oldPassword;
        private String newPassword;
    }

    @Data
    public static class BatchRequest {
        @NotBlank(message = "name must not be Blank")
        private String name;

        @NotBlank(message = "username must not be Blank")
        private String username;

        @NotBlank(message = "contactPhone must not be Blank")
        private String contactPhone;
    }
}
