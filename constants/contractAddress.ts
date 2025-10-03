export const CONTRACT_ADDRESS = "0x3fd491cd70b7619d6121a4c12852788386440c4c"
export const CONTRACT_ABI = [
  {
    ""inputs"": [
      {
        ""internalType"": ""address[]"",
        ""name"": ""_owners"",
        ""type"": ""address[]""
      },
      {
        ""internalType"": ""uint256"",
        ""name"": ""_requiredConfirmations"",
        ""type"": ""uint256""
      }
    ],
    ""stateMutability"": ""nonpayable"",
    ""type"": ""constructor""
  },
  {
    ""anonymous"": false,
    ""inputs"": [
      {
        ""indexed"": true,
        ""internalType"": ""uint256"",
        ""name"": ""txId"",
        ""type"": ""uint256""
      },
      {
        ""indexed"": true,
        ""internalType"": ""address"",
        ""name"": ""owner"",
        ""type"": ""address""
      }
    ],
    ""name"": ""ConfirmationRevoked"",
    ""type"": ""event""
  },
  {
    ""anonymous"": false,
    ""inputs"": [
      {
        ""indexed"": true,
        ""internalType"": ""address"",
        ""name"": ""sender"",
        ""type"": ""address""
      },
      {
        ""indexed"": false,
        ""internalType"": ""uint256"",
        ""name"": ""amount"",
        ""type"": ""uint256""
      },
      {
        ""indexed"": false,
        ""internalType"": ""uint256"",
        ""name"": ""balance"",
        ""type"": ""uint256""
      }
    ],
    ""name"": ""Deposit"",
    ""type"": ""event""
  },
  {
    ""anonymous"": false,
    ""inputs"": [
      {
        ""indexed"": true,
        ""internalType"": ""uint256"",
        ""name"": ""txId"",
        ""type"": ""uint256""
      },
      {
        ""indexed"": true,
        ""internalType"": ""address"",
        ""name"": ""owner"",
        ""type"": ""address""
      }
    ],
    ""name"": ""TransactionConfirmed"",
    ""type"": ""event""
  },
  {
    ""anonymous"": false,
    ""inputs"": [
      {
        ""indexed"": true,
        ""internalType"": ""uint256"",
        ""name"": ""txId"",
        ""type"": ""uint256""
      },
      {
        ""indexed"": true,
        ""internalType"": ""address"",
        ""name"": ""executor"",
        ""type"": ""address""
      }
    ],
    ""name"": ""TransactionExecuted"",
    ""type"": ""event""
  },
  {
    ""anonymous"": false,
    ""inputs"": [
      {
        ""indexed"": true,
        ""internalType"": ""uint256"",
        ""name"": ""txId"",
        ""type"": ""uint256""
      },
      {
        ""indexed"": true,
        ""internalType"": ""address"",
        ""name"": ""submitter"",
        ""type"": ""address""
      },
      {
        ""indexed"": true,
        ""internalType"": ""address"",
        ""name"": ""to"",
        ""type"": ""address""
      },
      {
        ""indexed"": false,
        ""internalType"": ""uint256"",
        ""name"": ""value"",
        ""type"": ""uint256""
      }
    ],
    ""name"": ""TransactionSubmitted"",
    ""type"": ""event""
  },
  {
    ""inputs"": [
      {
        ""internalType"": ""uint256"",
        ""name"": ""_txId"",
        ""type"": ""uint256""
      }
    ],
    ""name"": ""confirmTransaction"",
    ""outputs"": [],
    ""stateMutability"": ""nonpayable"",
    ""type"": ""function""
  },
  {
    ""inputs"": [
      {
        ""internalType"": ""uint256"",
        ""name"": """",
        ""type"": ""uint256""
      },
      {
        ""internalType"": ""address"",
        ""name"": """",
        ""type"": ""address""
      }
    ],
    ""name"": ""confirmations"",
    ""outputs"": [
      {
        ""internalType"": ""bool"",
        ""name"": """",
        ""type"": ""bool""
      }
    ],
    ""stateMutability"": ""view"",
    ""type"": ""function""
  },
  {
    ""inputs"": [
      {
        ""internalType"": ""uint256"",
        ""name"": ""_txId"",
        ""type"": ""uint256""
      }
    ],
    ""name"": ""executeTransaction"",
    ""outputs"": [],
    ""stateMutability"": ""nonpayable"",
    ""type"": ""function""
  },
  {
    ""inputs"": [],
    ""name"": ""getBalance"",
    ""outputs"": [
      {
        ""internalType"": ""uint256"",
        ""name"": """",
        ""type"": ""uint256""
      }
    ],
    ""stateMutability"": ""view"",
    ""type"": ""function""
  },
  {
    ""inputs"": [
      {
        ""internalType"": ""uint256"",
        ""name"": ""_txId"",
        ""type"": ""uint256""
      }
    ],
    ""name"": ""getConfirmationCount"",
    ""outputs"": [
      {
        ""internalType"": ""uint256"",
        ""name"": """",
        ""type"": ""uint256""
      }
    ],
    ""stateMutability"": ""view"",
    ""type"": ""function""
  },
  {
    ""inputs"": [
      {
        ""internalType"": ""uint256"",
        ""name"": ""_txId"",
        ""type"": ""uint256""
      }
    ],
    ""name"": ""getConfirmations"",
    ""outputs"": [
      {
        ""internalType"": ""address[]"",
        ""name"": """",
        ""type"": ""address[]""
      }
    ],
    ""stateMutability"": ""view"",
    ""type"": ""function""
  },
  {
    ""inputs"": [],
    ""name"": ""getOwners"",
    ""outputs"": [
      {
        ""internalType"": ""address[]"",
        ""name"": """",
        ""type"": ""address[]""
      }
    ],
    ""stateMutability"": ""view"",
    ""type"": ""function""
  },
  {
    ""inputs"": [
      {
        ""internalType"": ""uint256"",
        ""name"": ""_txId"",
        ""type"": ""uint256""
      }
    ],
    ""name"": ""getTransaction"",
    ""outputs"": [
      {
        ""internalType"": ""address"",
        ""name"": ""to"",
        ""type"": ""address""
      },
      {
        ""internalType"": ""uint256"",
        ""name"": ""value"",
        ""type"": ""uint256""
      },
      {
        ""internalType"": ""bytes"",
        ""name"": ""data"",
        ""type"": ""bytes""
      },
      {
        ""internalType"": ""bool"",
        ""name"": ""executed"",
        ""type"": ""bool""
      },
      {
        ""internalType"": ""uint256"",
        ""name"": ""confirmationCount"",
        ""type"": ""uint256""
      }
    ],
    ""stateMutability"": ""view"",
    ""type"": ""function""
  },
  {
    ""inputs"": [
      {
        ""internalType"": ""uint256"",
        ""name"": ""_txId"",
        ""type"": ""uint256""
      },
      {
        ""internalType"": ""address"",
        ""name"": ""_owner"",
        ""type"": ""address""
      }
    ],
    ""name"": ""isConfirmedBy"",
    ""outputs"": [
      {
        ""internalType"": ""bool"",
        ""name"": """",
        ""type"": ""bool""
      }
    ],
    ""stateMutability"": ""view"",
    ""type"": ""function""
  },
  {
    ""inputs"": [
      {
        ""internalType"": ""address"",
        ""name"": """",
        ""type"": ""address""
      }
    ],
    ""name"": ""isOwner"",
    ""outputs"": [
      {
        ""internalType"": ""bool"",
        ""name"": """",
        ""type"": ""bool""
      }
    ],
    ""stateMutability"": ""view"",
    ""type"": ""function""
  },
  {
    ""inputs"": [
      {
        ""internalType"": ""uint256"",
        ""name"": """",
        ""type"": ""uint256""
      }
    ],
    ""name"": ""owners"",
    ""outputs"": [
      {
        ""internalType"": ""address"",
        ""name"": """",
        ""type"": ""address""
      }
    ],
    ""stateMutability"": ""view"",
    ""type"": ""function""
  },
  {
    ""inputs"": [],
    ""name"": ""requiredConfirmations"",
    ""outputs"": [
      {
        ""internalType"": ""uint256"",
        ""name"": """",
        ""type"": ""uint256""
      }
    ],
    ""stateMutability"": ""view"",
    ""type"": ""function""
  },
  {
    ""inputs"": [
      {
        ""internalType"": ""uint256"",
        ""name"": ""_txId"",
        ""type"": ""uint256""
      }
    ],
    ""name"": ""revokeConfirmation"",
    ""outputs"": [],
    ""stateMutability"": ""nonpayable"",
    ""type"": ""function""
  },
  {
    ""inputs"": [
      {
        ""internalType"": ""address"",
        ""name"": ""_to"",
        ""type"": ""address""
      },
      {
        ""internalType"": ""uint256"",
        ""name"": ""_value"",
        ""type"": ""uint256""
      },
      {
        ""internalType"": ""bytes"",
        ""name"": ""_data"",
        ""type"": ""bytes""
      }
    ],
    ""name"": ""submitTransaction"",
    ""outputs"": [
      {
        ""internalType"": ""uint256"",
        ""name"": """",
        ""type"": ""uint256""
      }
    ],
    ""stateMutability"": ""nonpayable"",
    ""type"": ""function""
  },
  {
    ""inputs"": [],
    ""name"": ""transactionCount"",
    ""outputs"": [
      {
        ""internalType"": ""uint256"",
        ""name"": """",
        ""type"": ""uint256""
      }
    ],
    ""stateMutability"": ""view"",
    ""type"": ""function""
  },
  {
    ""inputs"": [
      {
        ""internalType"": ""uint256"",
        ""name"": """",
        ""type"": ""uint256""
      }
    ],
    ""name"": ""transactions"",
    ""outputs"": [
      {
        ""internalType"": ""address"",
        ""name"": ""to"",
        ""type"": ""address""
      },
      {
        ""internalType"": ""uint256"",
        ""name"": ""value"",
        ""type"": ""uint256""
      },
      {
        ""internalType"": ""bytes"",
        ""name"": ""data"",
        ""type"": ""bytes""
      },
      {
        ""internalType"": ""bool"",
        ""name"": ""executed"",
        ""type"": ""bool""
      },
      {
        ""internalType"": ""uint256"",
        ""name"": ""confirmationCount"",
        ""type"": ""uint256""
      }
    ],
    ""stateMutability"": ""view"",
    ""type"": ""function""
  },
  {
    ""stateMutability"": ""payable"",
    ""type"": ""receive""
  }
]