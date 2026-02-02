package com.travel.service;

import com.travel.model.Transaction;
import com.travel.repository.TransactionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.util.HexFormat;

@Service
@RequiredArgsConstructor
public class PaymentService {

    private final TransactionRepository transactionRepository;

    @Value("${razorpay.webhook.secret:test_secret}")
    private String webhookSecret;

    public boolean verifySignature(String payload, String signature) {
        try {
            Mac sha256_HMAC = Mac.getInstance("HmacSHA256");
            SecretKeySpec secret_key = new SecretKeySpec(webhookSecret.getBytes(StandardCharsets.UTF_8), "HmacSHA256");
            sha256_HMAC.init(secret_key);
            byte[] hash = sha256_HMAC.doFinal(payload.getBytes(StandardCharsets.UTF_8));
            String generatedSignature = HexFormat.of().formatHex(hash);
            return generatedSignature.equals(signature);
        } catch (Exception e) {
            return false;
        }
    }

    public void processSuccessfulPayment(String orderId, String paymentId) {
        transactionRepository.findByRazorpayOrderId(orderId).ifPresent(transaction -> {
            transaction.setRazorpayPaymentId(paymentId);
            transaction.setStatus(Transaction.PaymentStatus.SUCCESS);
            transaction.setRazorpayPaymentId(paymentId);
            transactionRepository.save(transaction);
            // Additional logic to unlock AI Itinerary can be triggered here
        });
    }
}
