import { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";

export const useFaceDetection = () => {
  const [loadingModels, setLoadingModels] = useState(true);
  const [expressions, setExpressions] = useState<faceapi.FaceExpressions | null>(null);
  const [detectedHappy, setDetectedHappy] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const loadModels = async () => {
      const MODEL_URL = "/models";
      await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
      await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
      setLoadingModels(false);
    };
    loadModels();
  }, []);

  useEffect(() => {
    const startCamera = async () => {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
    };
    startCamera();
  }, []);

  useEffect(() => {
    if (loadingModels || !videoRef.current) return;

    const interval = setInterval(async () => {
      const detections = await faceapi
        .detectSingleFace(videoRef.current!, new faceapi.TinyFaceDetectorOptions())
        .withFaceExpressions();

      if (detections) {
        setExpressions(detections.expressions);
        if (detections.expressions.happy > 0.7 && !detectedHappy) {
          setDetectedHappy(true);
        }
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [loadingModels, detectedHappy]);

  return { videoRef, expressions, detectedHappy, loadingModels };
};
