package com.casaroyale.controller;
import com.casaroyale.model.ContactRequest;
import com.casaroyale.service.ContactService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
@RestController
@RequestMapping("/api")
public class ContactController {
    @Autowired private ContactService contactService;
    @PostMapping("/contact")
    public ResponseEntity<Map<String,String>> submit(@RequestBody ContactRequest req) {
        contactService.processContact(req);
        return ResponseEntity.ok(Map.of("status","success","message","Thank you!"));
    }
    @GetMapping("/health")
    public ResponseEntity<Map<String,String>> health() {
        return ResponseEntity.ok(Map.of("status","UP","service","CASA Royale"));
    }
}
