package com.ebuspass.exception;

/**
 * Custom RuntimeException thrown when a requested database record
 * (such as a PassCategory or User) does not exist.
 */
public class ResourceNotFoundException extends RuntimeException {
    public ResourceNotFoundException(String message) {
        super(message);
    }
}
