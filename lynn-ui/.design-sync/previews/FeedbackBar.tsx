import { useState } from 'react';
import { FeedbackBar } from 'lynn-ui';

export function Default() {
  const [rating, setRating] = useState<'up' | 'down' | undefined>();
  return <FeedbackBar onCopy={() => {}} onRetry={() => {}} onRate={setRating} rating={rating} />;
}

export function RatedUp() {
  return <FeedbackBar onCopy={() => {}} onRetry={() => {}} onRate={() => {}} rating="up" />;
}

export function RatedDown() {
  return <FeedbackBar onCopy={() => {}} onRetry={() => {}} onRate={() => {}} rating="down" />;
}

export function CopyAndRateOnly() {
  return <FeedbackBar onCopy={() => {}} onRate={() => {}} />;
}
