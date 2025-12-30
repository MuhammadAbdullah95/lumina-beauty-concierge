
import { useState, useCallback, useEffect } from 'react';
import { Message, OrderStep, Product } from '../types';
import { processOrderRequest } from '../services/geminiService';
import { PRODUCTS } from '../constants';

export const useConcierge = () => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [orderStep, setOrderStep] = useState<OrderStep>(OrderStep.INITIAL);
    const [isTyping, setIsTyping] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

    // Initial Greeting
    useEffect(() => {
        const greet = async () => {
            setIsTyping(true);
            await new Promise(resolve => setTimeout(resolve, 1000));
            const initialMessage: Message = {
                role: 'assistant',
                content: "Welcome to Lumina Beauty. Our curated collection is available for your perusal until December 30, 2025.",
                timestamp: new Date()
            };
            const promptMessage: Message = {
                role: 'assistant',
                content: "Which product would you like to order today?",
                timestamp: new Date()
            };
            setMessages([initialMessage, promptMessage]);
            setOrderStep(OrderStep.AWAITING_SELECTION);
            setIsTyping(false);
        };
        greet();
    }, []);

    const handleSendMessage = useCallback(async (text: string) => {
        // Add User Message
        const userMessage: Message = {
            role: 'user',
            content: text,
            timestamp: new Date()
        };
        setMessages(prev => [...prev, userMessage]);
        setIsTyping(true);

        // Process Logic
        try {
            // Always treat input as a new request or selection, 
            // unless we are specifically in a blocking state (which we avoid now).

            // 1. Check for Checkout / Bulk Order
            const isCheckout = text.toLowerCase().includes("checkout") || text.toLowerCase().includes("total:");
            if (isCheckout) {
                // Extract total if available, otherwise just acknowledge
                const totalMatch = text.match(/Total:\s*\$(\d+\.?\d*)/i);
                const totalAmount = totalMatch ? totalMatch[1] : null;

                await new Promise(resolve => setTimeout(resolve, 1000));

                const confirmMsg: Message = {
                    role: 'assistant',
                    content: totalAmount
                        ? `Thank you. I have processed your cart. \n**Total Bill: $${parseFloat(totalAmount).toFixed(2)}**`
                        : "Thank you. I am processing your list of items now.",
                    timestamp: new Date()
                };
                setMessages(prev => [...prev, confirmMsg]);

                await new Promise(resolve => setTimeout(resolve, 1200));

                const successMsg: Message = {
                    role: 'assistant',
                    content: "Order confirmed. Your luxury collection is being prepared for shipment.",
                    timestamp: new Date()
                };
                setMessages(prev => [...prev, successMsg]);

                // Reset
                await new Promise(resolve => setTimeout(resolve, 2000));
                setOrderStep(OrderStep.AWAITING_SELECTION);

                const nextMsg: Message = {
                    role: 'assistant',
                    content: "Is there anything else I can assist you with today?",
                    timestamp: new Date()
                };
                setMessages(prev => [...prev, nextMsg]);
                return; // Exit early
            }

            // 2. Check for Single Product Selection (Number Only or specific "Product 1" intent)
            const productNo = parseInt(text.match(/\b\d+\b/)?.[0] || ''); // Stronger word boundary check
            const product = !isNaN(productNo) ? PRODUCTS.find(p => p.no === productNo) : null;

            // Only trigger single product flow if it looks like a short selection command (e.g. "1", "Product 1") 
            // and NOT if it's a long sentence that happens to have a number.
            const isShortCommand = text.length < 20 || text.toLowerCase().includes("product");

            if (product && isShortCommand) {
                setSelectedProduct(product);
                await new Promise(resolve => setTimeout(resolve, 800));

                const billMessage: Message = {
                    role: 'assistant',
                    content: `Total Bill: $${product.price.toFixed(2)}`,
                    timestamp: new Date()
                };
                setMessages(prev => [...prev, billMessage]);

                await new Promise(resolve => setTimeout(resolve, 1200));

                const confirmMessage: Message = {
                    role: 'assistant',
                    content: "Order confirmed.",
                    timestamp: new Date()
                };
                setMessages(prev => [...prev, confirmMessage]);
                setOrderStep(OrderStep.CONFIRMED);

                // AUTO RESET FLOW
                await new Promise(resolve => setTimeout(resolve, 1500));
                const resetMsg: Message = {
                    role: 'assistant',
                    content: "Your order is being processed. Would you like to order something else?",
                    timestamp: new Date()
                };
                setMessages(prev => [...prev, resetMsg]);
                setOrderStep(OrderStep.AWAITING_SELECTION);
                setSelectedProduct(null);

            } else {
                // If the user talks while in CONFIRMED state (edge case if they type fast),
                // we should just process it as a new AI request or ignore if truly blocking.
                // But with the auto-reset above, we can just process everything via AI if it's not a product number.

                const geminiResponse = await processOrderRequest(text);
                const responseMsg: Message = {
                    role: 'assistant',
                    content: geminiResponse,
                    timestamp: new Date()
                };
                setMessages(prev => [...prev, responseMsg]);
            }
        } catch (error) {
            console.error(error);
            const errorMsg: Message = {
                role: 'assistant',
                content: "I'm having trouble connecting to the boutique server. Please try again.",
                timestamp: new Date()
            };
            setMessages(prev => [...prev, errorMsg]);
        } finally {
            setIsTyping(false);
        }
    }, [orderStep]);

    return {
        messages,
        isTyping,
        handleSendMessage,
        selectedProduct
    };
};
