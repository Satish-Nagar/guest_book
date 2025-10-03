export const CONTRACT_ADDRESS="0xd1429c001f78494c911a29c0c4fe776853635935"
export const CONTRACT_ABI=[
  {
    ""inputs"": [],
    ""stateMutability"": ""nonpayable"",
    ""type"": ""constructor""
  },
  {
    ""anonymous"": false,
    ""inputs"": [
      {
        ""indexed"": true,
        ""internalType"": ""address"",
        ""name"": ""signer"",
        ""type"": ""address""
      },
      {
        ""indexed"": false,
        ""internalType"": ""string"",
        ""name"": ""name"",
        ""type"": ""string""
      },
      {
        ""indexed"": false,
        ""internalType"": ""string"",
        ""name"": ""message"",
        ""type"": ""string""
      },
      {
        ""indexed"": false,
        ""internalType"": ""uint256"",
        ""name"": ""timestamp"",
        ""type"": ""uint256""
      }
    ],
    ""name"": ""NewEntry"",
    ""type"": ""event""
  },
  {
    ""inputs"": [
      {
        ""internalType"": ""uint256"",
        ""name"": """",
        ""type"": ""uint256""
      }
    ],
    ""name"": ""entries"",
    ""outputs"": [
      {
        ""internalType"": ""address"",
        ""name"": ""signer"",
        ""type"": ""address""
      },
      {
        ""internalType"": ""string"",
        ""name"": ""name"",
        ""type"": ""string""
      },
      {
        ""internalType"": ""string"",
        ""name"": ""message"",
        ""type"": ""string""
      },
      {
        ""internalType"": ""uint256"",
        ""name"": ""timestamp"",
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
        ""name"": ""index"",
        ""type"": ""uint256""
      }
    ],
    ""name"": ""getEntry"",
    ""outputs"": [
      {
        ""internalType"": ""address"",
        ""name"": """",
        ""type"": ""address""
      },
      {
        ""internalType"": ""string"",
        ""name"": """",
        ""type"": ""string""
      },
      {
        ""internalType"": ""string"",
        ""name"": """",
        ""type"": ""string""
      },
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
    ""inputs"": [],
    ""name"": ""getTotalEntries"",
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
    ""inputs"": [],
    ""name"": ""owner"",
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
    ""inputs"": [
      {
        ""internalType"": ""string"",
        ""name"": ""_name"",
        ""type"": ""string""
      },
      {
        ""internalType"": ""string"",
        ""name"": ""_message"",
        ""type"": ""string""
      }
    ],
    ""name"": ""signGuestbook"",
    ""outputs"": [],
    ""stateMutability"": ""nonpayable"",
    ""type"": ""function""
  }
]