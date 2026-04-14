package com.casaroyale.service;
import com.casaroyale.model.ContactRequest;
import org.springframework.stereotype.Service;
@Service
public class ContactService {
    public void processContact(ContactRequest req) {
        System.out.println("Enquiry: " + req.getName() + " " + req.getMobile());
    }
}
