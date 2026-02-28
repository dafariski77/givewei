"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { parseEther } from "viem";
import {
  useAccount,
  useWriteContract,
  useWaitForTransactionReceipt,
} from "wagmi";
import { useEffect } from "react";
import { toast } from "sonner";

import {
  DONATION_CONTRACT_ADDRESS,
  DONATION_CONTRACT_ABI,
} from "@/lib/contract";
import { donationSchema, type DonationFormData } from "@/lib/schemas";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

type Props = {
  creatorName: string;
  creatorWalletAddress: string;
  onDonationConfirmed: () => void;
};

export function DonationForm({
  creatorName,
  creatorWalletAddress,
  onDonationConfirmed,
}: Props) {
  const { address } = useAccount();

  const form = useForm<DonationFormData>({
    resolver: zodResolver(donationSchema),
    defaultValues: { amount: "", message: "" },
  });

  const {
    data: hash,
    isPending: isWritePending,
    writeContract,
  } = useWriteContract();

  const { isLoading: isConfirming, isSuccess: isConfirmed } =
    useWaitForTransactionReceipt({ hash });

  useEffect(() => {
    if (isConfirmed) {
      toast.success(`Donated successfully to ${creatorName}!`);
      form.reset();
      onDonationConfirmed();
    }
  }, [isConfirmed, creatorName, form, onDonationConfirmed]);

  const isMining = isWritePending || isConfirming;
  const isSelf = address?.toLowerCase() === creatorWalletAddress.toLowerCase();

  const onSubmit = (data: DonationFormData) => {
    writeContract({
      address: DONATION_CONTRACT_ADDRESS as `0x${string}`,
      abi: DONATION_CONTRACT_ABI,
      functionName: "donate",
      args: [creatorWalletAddress, data.message],
      value: parseEther(data.amount),
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="amount"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Amount (ETH)</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  step="0.0001"
                  min="0"
                  placeholder="0.01"
                  disabled={isMining}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Message</FormLabel>
              <FormControl>
                <Input
                  placeholder="Say something nice..."
                  disabled={isMining}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          className="w-full"
          disabled={isMining || isSelf}
          variant={isSelf ? "secondary" : "default"}
        >
          {isSelf
            ? "Cannot donate to yourself"
            : isWritePending
              ? "Confirm in Wallet..."
              : isConfirming
                ? "Mining Transaction..."
                : "Donate ETH"}
        </Button>

        {hash && (
          <p className="text-xs text-center text-muted-foreground">
            Tx Hash: {hash}
          </p>
        )}
      </form>
    </Form>
  );
}
