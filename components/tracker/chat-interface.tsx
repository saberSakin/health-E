"use client";

import {
  useState,
  useRef,
  useEffect,
  type KeyboardEvent,
  type ChangeEvent,
} from "react";
import { toast } from "@/hooks/use-toast";
import { ImageUploader } from "./image-uploader";
import { FoodResultCard } from "./food-result-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ImagePlus, SendHorizontal } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  userId: string;
  date: string;
  foodData?: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    description: string;
  };
}

const quickResponses = [
  "I had a grilled chicken salad with olive oil",
  "Banana and protein shake",
  "2 eggs with toast and avocado",
  "Steak with potatoes and vegetables",
];

export default function ChatInterface() {
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isImageDialogOpen, setIsImageDialogOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadMessages = async () => {
      try {
        const response = await fetch("/api/chat");
        if (!response.ok) throw new Error("Failed to load messages");
        const data = await response.json();
        setMessages(data.messages);
      } catch (error) {
        console.error("Error loading messages:", error);
        toast({
          title: "Error loading messages",
          description: "Failed to load your chat history",
          variant: "destructive",
        });
      } finally {
        setIsInitialLoading(false);
      }
    };
    loadMessages();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const saveMessage = async (message: ChatMessage) => {
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(message),
      });
      if (!response.ok) throw new Error("Failed to save message");
    } catch (error) {
      console.error("Error saving message:", error);
      toast({
        title: "Error saving message",
        description: "Your message could not be saved",
        variant: "destructive",
      });
    }
  };

  const handleSubmit = async (inputText: string, isImage: boolean = false) => {
    if ((!inputText.trim() && !isImage) || (isImage && !uploadedImage)) return;

    const userContent = isImage ? "Uploaded a food image" : inputText;
    const newUserMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: userContent,
      timestamp: new Date(),
      userId: "",
      date: new Date().toISOString().split("T")[0],
    };

    setMessages((prev) => [...prev, newUserMessage]);
    await saveMessage(newUserMessage);

    setInputValue("");
    setIsLoading(true);
    setIsImageDialogOpen(false);

    try {
      const response = await fetch("/api/calorie/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          isImage ? { image: uploadedImage } : { text: inputText }
        ),
      });

      if (!response.ok) throw new Error("Failed to analyze food");

      const data = await response.json();

      const newAssistantMessage: ChatMessage = {
        id: Date.now().toString() + "-response",
        role: "assistant",
        content: data.nutritionData.description,
        timestamp: new Date(),
        userId: "",
        date: new Date().toISOString().split("T")[0],
        foodData: {
          calories: data.nutritionData.calories,
          protein: data.nutritionData.protein,
          carbs: data.nutritionData.carbs,
          fat: data.nutritionData.fat,
          description: data.nutritionData.description,
        },
      };

      setMessages((prev) => [...prev, newAssistantMessage]);
      await saveMessage(newAssistantMessage);
      setUploadedImage(null);

      // Trigger summary update
      window.dispatchEvent(new CustomEvent("foodEntryAdded"));

      toast({
        title: "Food tracked successfully",
        description: "Your food has been analyzed and added to your daily log",
      });
    } catch (error) {
      console.error("Error analyzing food:", error);
      toast({
        title: "Analysis failed",
        description: "Failed to analyze your food. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" && !event.shiftKey && inputValue.trim()) {
      event.preventDefault();
      handleSubmit(inputValue);
    }
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
  };

  return (
    <div className="flex flex-col h-full relative">
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-20">
        {isInitialLoading ? (
          <div className="h-full flex items-center justify-center">
            <div className="max-w-[80%] rounded-lg p-4 bg-muted">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 bg-primary rounded-full animate-bounce" />
                <div className="h-2 w-2 bg-primary rounded-full animate-bounce [animation-delay:-.3s]" />
                <div className="h-2 w-2 bg-primary rounded-full animate-bounce [animation-delay:-.5s]" />
              </div>
            </div>
          </div>
        ) : messages.length === 0 ? (
          <div className="text-center text-muted-foreground py-8">
            <p className="text-lg font-medium mb-2">
              Start tracking your food!
            </p>
            <p className="text-sm mb-4">
              Type your food or upload an image to get started
            </p>
            <div className="grid grid-cols-2 gap-2 max-w-lg mx-auto">
              {quickResponses.map((text) => (
                <button
                  key={text}
                  onClick={() => setInputValue(text)}
                  className="p-2 text-sm text-left hover:bg-primary/10 rounded-lg transition-colors"
                >
                  {text}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-4 ${
                    message.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted"
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                  {message.foodData && (
                    <FoodResultCard foodData={message.foodData} />
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="max-w-[80%] rounded-lg p-4 bg-muted">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 bg-primary rounded-full animate-bounce" />
                    <div className="h-2 w-2 bg-primary rounded-full animate-bounce [animation-delay:-.3s]" />
                    <div className="h-2 w-2 bg-primary rounded-full animate-bounce [animation-delay:-.5s]" />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4 bg-background/80 backdrop-blur-sm border-t border-border">
        <div className="flex items-center gap-2 max-w-4xl mx-auto">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsImageDialogOpen(true)}
            className="shrink-0"
          >
            <ImagePlus className="h-5 w-5" />
          </Button>
          <Input
            value={inputValue}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            placeholder="Describe what you ate..."
            className="flex-1"
          />
          <Button
            onClick={() => handleSubmit(inputValue)}
            disabled={isLoading || !inputValue.trim()}
            size="icon"
            className="shrink-0"
          >
            <SendHorizontal className="h-5 w-5" />
          </Button>
        </div>
      </div>

      <Dialog open={isImageDialogOpen} onOpenChange={setIsImageDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <div className="space-y-4">
            <ImageUploader
              onImageUploaded={setUploadedImage}
              uploadedImage={uploadedImage}
            />
            {uploadedImage && (
              <Button
                onClick={() => handleSubmit("", true)}
                disabled={isLoading}
                className="w-full"
              >
                Analyze Image
              </Button>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
