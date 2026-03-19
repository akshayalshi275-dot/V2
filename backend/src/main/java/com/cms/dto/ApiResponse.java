package com.cms.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;

import java.time.LocalDateTime;

/**
 * Standard API Response wrapper
 */
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ApiResponse<T> {

    @JsonProperty("timestamp")
    private LocalDateTime timestamp;

    @JsonProperty("status")
    private String status;

    @JsonProperty("message")
    private String message;

    @JsonProperty("data")
    private T data;

    @JsonProperty("errors")
    private Object errors;

    // Constructors
    public ApiResponse() {
        this.timestamp = LocalDateTime.now();
    }

    public ApiResponse(String status, String message) {
        this();
        this.status = status;
        this.message = message;
    }

    public ApiResponse(String status, String message, T data) {
        this(status, message);
        this.data = data;
    }

    public ApiResponse(String status, String message, T data, Object errors) {
        this(status, message, data);
        this.errors = errors;
    }

    // Static factory methods
    public static <T> ApiResponse<T> success(String message) {
        return new ApiResponse<>("SUCCESS", message);
    }

    public static <T> ApiResponse<T> success(String message, T data) {
        return new ApiResponse<>("SUCCESS", message, data);
    }

    public static <T> ApiResponse<T> error(String message) {
        return new ApiResponse<>("ERROR", message);
    }

    public static <T> ApiResponse<T> error(String message, Object errors) {
        return new ApiResponse<>("ERROR", message, null, errors);
    }

    public static <T> ApiResponse<T> validationError(String message, Object errors) {
        return new ApiResponse<>("VALIDATION_ERROR", message, null, errors);
    }

    public static <T> ApiResponse<T> notFound(String message) {
        return new ApiResponse<>("NOT_FOUND", message);
    }

    public static <T> ApiResponse<T> unauthorized(String message) {
        return new ApiResponse<>("UNAUTHORIZED", message);
    }

    public static <T> ApiResponse<T> forbidden(String message) {
        return new ApiResponse<>("FORBIDDEN", message);
    }

    public static <T> ApiResponse<T> conflict(String message) {
        return new ApiResponse<>("CONFLICT", message);
    }

    // Getters and Setters
    public LocalDateTime getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public T getData() {
        return data;
    }

    public void setData(T data) {
        this.data = data;
    }

    public Object getErrors() {
        return errors;
    }

    public void setErrors(Object errors) {
        this.errors = errors;
    }
}
